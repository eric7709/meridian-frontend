import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';

/**
 * Receives a photo from the browser, uploads it to Cloudinary with the server-side secret and answers
 * with the finished link. The browser then sends only that link to the Spring Boot API.
 *
 * Needs (server-side only, never NEXT_PUBLIC_): CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY,
 * CLOUDINARY_API_SECRET and, optionally, CLOUDINARY_FOLDER (default "meridian").
 */
export const runtime = 'nodejs';

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const FOLDERS = new Set(['students', 'staff', 'logo']);
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api/meridian';
// Applied by Cloudinary when the image arrives, so the stored original is already web-sized.
const INCOMING_TRANSFORMATION = 'c_limit,w_800,h_800,q_auto:good';

const fail = (message: string, status: number) => NextResponse.json({ message }, { status });

/** Only signed-in users may upload: ask the API whether this token is good. */
const isSignedIn = async (authorization: string | null) => {
  if (!authorization?.startsWith('Bearer ')) return false;
  try {
    const response = await fetch(`${API_BASE}/auth/me`, { headers: { Authorization: authorization }, cache: 'no-store' });
    return response.ok;
  } catch {
    return false;
  }
};

/** Cloudinary signs the sorted "key=value" pairs (without file/api_key) followed by the secret. */
const sign = (params: Record<string, string>, secret: string) =>
  createHash('sha1')
    .update(Object.keys(params).sort().map((key) => `${key}=${params[key]}`).join('&') + secret)
    .digest('hex');

export async function POST(request: Request) {
  if (!(await isSignedIn(request.headers.get('authorization')))) return fail('Sign in to upload photos.', 401);

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return fail('Photo upload is not set up on the server yet.', 500);

  let incoming: FormData;
  try {
    incoming = await request.formData();
  } catch {
    return fail('The upload could not be read.', 400);
  }
  const file = incoming.get('file');
  if (!(file instanceof File)) return fail('Choose a photo to upload.', 400);
  if (!TYPES.has(file.type)) return fail('Use a JPG, PNG or WebP photo.', 400);
  if (file.size > MAX_BYTES) return fail('That photo is larger than 5 MB.', 400);

  const purpose = String(incoming.get('folder') ?? '');
  const folder = `${process.env.CLOUDINARY_FOLDER || 'meridian'}/${FOLDERS.has(purpose) ? purpose : 'other'}`;
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signed = { folder, timestamp, transformation: INCOMING_TRANSFORMATION };

  const body = new FormData();
  body.append('file', file);
  body.append('api_key', apiKey);
  body.append('signature', sign(signed, apiSecret));
  Object.entries(signed).forEach(([key, value]) => body.append(key, value));

  let result: Response;
  try {
    result = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: 'POST', body });
  } catch {
    return fail('The image service could not be reached. Try again.', 502);
  }
  const data = (await result.json().catch(() => ({}))) as { secure_url?: string; public_id?: string; error?: { message?: string } };
  if (!result.ok || !data.secure_url) return fail(data.error?.message || 'The photo could not be uploaded.', 502);

  return NextResponse.json({ url: data.secure_url, publicId: data.public_id });
}
