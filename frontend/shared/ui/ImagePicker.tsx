'use client';

import { useRef, useState } from 'react';
import { Camera, Loader2, Upload, X } from 'lucide-react';
import { useUploadImage, type UploadFolder } from '@/features/media/hooks/useUploadImage';

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = 'image/jpeg,image/png,image/webp';

interface ImagePickerProps {
  /** Current image link, or empty. */
  value: string;
  /** Called with the finished Cloudinary link, or '' when the image is removed. */
  onChange: (url: string) => void;
  folder: UploadFolder;
  /** Used for the initials shown while there is no image. */
  name?: string;
  label?: string;
  hint?: string;
  size?: number;
  /** "circle" for people, "rounded" for a logo, which a circle would crop. */
  shape?: 'circle' | 'rounded';
  disabled?: boolean;
}

const initialsOf = (name?: string) => {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  return `${parts[0][0]}${parts.length > 1 ? parts[parts.length - 1][0] : ''}`.toUpperCase();
};

/**
 * A round preview with a small X in its corner to remove the image, plus an Upload / Change button.
 * The file goes to /api/upload; only the finished link is kept in the form.
 */
export default function ImagePicker({ value, onChange, folder, name, label = 'Photo', hint = 'JPG, PNG or WebP, up to 5 MB.', size = 96, shape = 'circle', disabled }: ImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useUploadImage();
  const [error, setError] = useState('');
  const busy = upload.isPending;
  const radius = shape === 'circle' ? '50%' : 16;

  const pick = async (file?: File) => {
    if (!file) return;
    setError('');
    if (!ACCEPT.split(',').includes(file.type)) { setError('Use a JPG, PNG or WebP image.'); return; }
    if (file.size > MAX_BYTES) { setError('That image is larger than 5 MB.'); return; }
    try {
      const { url } = await upload.mutateAsync({ file, folder });
      onChange(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'The image could not be uploaded.');
    }
  };

  const initials = initialsOf(name);

  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <div
          style={{ width: size, height: size, borderRadius: radius, border: '1px solid #E4E8F0', overflow: 'hidden' }}
          className="relative flex items-center justify-center bg-[#F1F4FB] text-[#2F5BEA]"
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={name ? `${name} photo` : 'Selected image'} style={{ width: '100%', height: '100%', objectFit: shape === 'circle' ? 'cover' : 'contain' }} />
          ) : initials ? (
            <span style={{ fontSize: size / 3 }} className="font-extrabold">{initials}</span>
          ) : (
            <Camera size={size / 3} className="text-[#9AA7C2]" />
          )}
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.75)' }}>
              <Loader2 size={size / 3.5} className="animate-spin text-[#2F5BEA]" />
            </span>
          )}
        </div>

        {value && !busy && !disabled && (
          <button
            type="button"
            onClick={() => { setError(''); onChange(''); }}
            aria-label="Remove image"
            title="Remove image"
            style={{ position: 'absolute', top: shape === 'circle' ? 2 : -6, right: shape === 'circle' ? 2 : -6, width: 24, height: 24, border: '2px solid #fff', boxShadow: '0 2px 6px rgba(20,33,61,0.25)' }}
            className="flex items-center justify-center rounded-full bg-[#14213D] text-white transition hover:bg-[#B42318]"
          >
            <X size={13} strokeWidth={3} />
          </button>
        )}
      </div>

      <div className="min-w-0">
        <p className="text-[12px] font-bold text-[#14213D]">{label}</p>
        <p className="mt-0.5 text-[11px] text-[#8A94A6]">{hint}</p>
        <button
          type="button"
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
          style={{ border: '1px solid #DDE2EC' }}
          className="mt-2 inline-flex h-8 items-center gap-1.5 rounded-lg bg-white px-3 text-[12px] font-semibold text-[#2F5BEA] transition hover:bg-[#F7F9FF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Upload size={13} /> {value ? 'Change' : 'Upload'}
        </button>
        {error && <p role="alert" className="mt-1.5 text-[11px] font-medium text-[#C62828]">{error}</p>}
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          hidden
          onChange={(event) => { void pick(event.target.files?.[0]); event.target.value = ''; }}
        />
      </div>
    </div>
  );
}
