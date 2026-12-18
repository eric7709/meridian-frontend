import { isHeadPost } from '@/features/prefect/utils';
import type { PrefectPostResponse as PrefectPost } from '@/features/prefect/types';

export const PAGE_SIZE = 10;

export const initials = (name?: string | null) =>
  (name ?? '').split(' ').filter(Boolean).map((part) => part[0]).slice(0, 2).join('').toUpperCase();

/** Head Boy / Head Girl first, then senior before junior, then by title. */
export const sortPosts = (posts: PrefectPost[]): PrefectPost[] =>
  [...posts].sort((a, b) =>
    Number(isHeadPost(b.title)) - Number(isHeadPost(a.title))
    || (a.section === b.section ? 0 : a.section === 'SENIOR' ? -1 : 1)
    || a.title.localeCompare(b.title));

export const matchesSearch = (post: PrefectPost, query: string) => {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [post.title, post.studentName, post.studentNo].some((value) => value?.toLowerCase().includes(needle));
};
