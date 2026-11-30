import type { Chapter, ThemeId } from '../types/curriculum';
import { GRAMMAIRE_PART_1 } from './grammaire1';
import { GRAMMAIRE_PART_2 } from './grammaire2';
import { CONJUGAISON_PART_1 } from './conjugaison1';
import { CONJUGAISON_PART_2 } from './conjugaison2';
import { ORTHOGRAPHE_PART_1 } from './orthographe1';
import { ORTHOGRAPHE_PART_2 } from './orthographe2';
import { LEXIQUE_PART_1 } from './lexique1';
import { LEXIQUE_PART_2 } from './lexique2';

export { THEMES, THEME_BY_ID, HERO_IMAGE_URL } from './themes';

export const ALL_CHAPTERS: Chapter[] = [
  ...GRAMMAIRE_PART_1,
  ...GRAMMAIRE_PART_2,
  ...CONJUGAISON_PART_1,
  ...CONJUGAISON_PART_2,
  ...ORTHOGRAPHE_PART_1,
  ...ORTHOGRAPHE_PART_2,
  ...LEXIQUE_PART_1,
  ...LEXIQUE_PART_2,
];

export const CHAPTER_BY_ID: Record<number, Chapter> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.id, ch])
);

export function getChaptersByTheme(themeId: ThemeId): Chapter[] {
  return ALL_CHAPTERS.filter((ch) => ch.themeId === themeId);
}

export function getAdjacentChapters(chapterId: number): {
  prev: Chapter | null;
  next: Chapter | null;
} {
  const idx = ALL_CHAPTERS.findIndex((c) => c.id === chapterId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_CHAPTERS[idx - 1] : null,
    next: idx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[idx + 1] : null,
  };
}
