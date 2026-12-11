import type { ClassRoomResponse, Level } from '@/features/classroom';

export type { Level };

/** A classroom row from the API, narrowed to the fields the admin UI always renders. */
export type ClassRoom = ClassRoomResponse & {
  id: number;
  name: string;
  level: Level;
  arm: string;
};

export const isClassRoom = (c: ClassRoomResponse): c is ClassRoom =>
  c.id != null && c.name != null && c.level != null && c.arm != null;
