import {
  Church,
  Crown,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Library,
  Music,
  Newspaper,
  PartyPopper,
  ShieldCheck,
  Star,
  Trophy,
  Utensils,
  Clock,
  type LucideIcon,
} from 'lucide-react';
import type { MyPrefectPost, PrefectPostResponse } from '../types';

export const prefectKeys = {
  all: ['prefects'] as const,
  me: () => [...prefectKeys.all, 'me'] as const,
  list: () => [...prefectKeys.all, 'list'] as const,
  candidates: (postId: number | undefined, params: object) =>
    [...prefectKeys.all, 'candidates', postId, params] as const,
};

/** Head Boy and Head Girl are the two top posts; every other post is a regular prefect. */
export const isHeadPost = (title: string): boolean => /^head[\s-]*(boy|girl)$/i.test(title.trim());

/** Highest posts first, so the most senior post is the one shown when space is tight. */
export const sortPosts = (posts: MyPrefectPost[]): MyPrefectPost[] =>
  [...posts].sort((a, b) => Number(isHeadPost(b.title)) - Number(isHeadPost(a.title)));

// Order matters: the first keyword found in the title wins ("Assistant Head Boy" is a star, not a crown).
const ICON_RULES: [RegExp, LucideIcon][] = [
  [/assistant|deputy/i, Star],
  [/sport|games|athletic/i, Trophy],
  [/social|entertain|events?/i, PartyPopper],
  [/librar/i, Library],
  [/health|sick|medical/i, HeartPulse],
  [/time/i, Clock],
  [/dining|food|kitchen|refectory/i, Utensils],
  [/chapel|church|mosque|relig|spirit|prayer/i, Church],
  [/academic|education|study/i, GraduationCap],
  [/welfare|care|guidance/i, HeartHandshake],
  [/environment|garden|sanitation|clean/i, Leaf],
  [/press|media|news/i, Newspaper],
  [/music|choir|culture|drama/i, Music],
];

/** Head Boy/Girl always get the crown; other posts get an icon that fits the post, or a shield. */
export const getPostIcon = (title: string): LucideIcon => {
  if (isHeadPost(title)) return Crown;
  return ICON_RULES.find(([pattern]) => pattern.test(title))?.[1] ?? ShieldCheck;
};

export const sectionLabel = (section: MyPrefectPost['section']): string =>
  section === 'JUNIOR' ? 'Junior' : 'Senior';

/** Senior posts first, head posts first within a section, then in the order the superadmin created them. */
export const sortAdminPosts = (posts: PrefectPostResponse[]): PrefectPostResponse[] =>
  [...posts].sort((a, b) => {
    if (a.section !== b.section) return a.section === 'SENIOR' ? -1 : 1;
    const head = Number(isHeadPost(b.title)) - Number(isHeadPost(a.title));
    return head || a.id - b.id;
  });
