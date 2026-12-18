import type { PageResponse } from '@/features/common/types';

export type PrefectSection = 'JUNIOR' | 'SENIOR';

/** One prefect post held by the signed-in student (GET /prefects/me). */
export interface MyPrefectPost {
  id: number;
  title: string;
  section: PrefectSection;
}

/** A post as the admin table sees it (GET /prefects): every post, with its holder in the chosen branch. */
export interface PrefectPostResponse {
  id: number;
  title: string;
  section: PrefectSection;
  studentId?: number | null;
  studentName?: string | null;
  studentNo?: string | null;
  className?: string | null;
}

/** A student who can take a post (GET /prefects/{id}/students). */
export interface PrefectCandidate {
  id: number;
  fullName: string;
  studentNo?: string | null;
  className?: string | null;
  /** Title of the post this student already holds, if any: they cannot take a second one. */
  heldPost?: string | null;
  /** False for a student in the other section (a junior cannot hold a senior post): listed, but not pickable. */
  eligible: boolean;
}

export type PrefectCandidatePage = PageResponse<PrefectCandidate>;

export interface PrefectCandidateParams {
  search?: string;
  page?: number;
  limit?: number;
}

export interface CreatePrefectPostRequest {
  title: string;
  section: PrefectSection;
}
