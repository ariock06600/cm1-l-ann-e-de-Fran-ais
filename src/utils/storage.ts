import type { AnonymousProgress, ChapterProgress } from '../types/curriculum';
import type { ChapterResultSummary } from './exerciseEngine';

// Generic local key — contains strictly anonymous chapter scores, zero personal data
const STORAGE_KEY = 'mots_respect_cm1_anonymous_progress_v1';

export const EMPTY_PROGRESS: AnonymousProgress = {
  chapters: {},
};

export function loadAnonymousProgress(): AnonymousProgress {
  if (typeof window === 'undefined') return EMPTY_PROGRESS;
  for (const store of [() => window.localStorage, () => window.sessionStorage]) {
    try {
      const raw = store().getItem(STORAGE_KEY);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as Partial<AnonymousProgress>;
      if (parsed && typeof parsed.chapters === 'object' && parsed.chapters !== null) {
        return { chapters: parsed.chapters };
      }
    } catch {
      // Try next storage backend
    }
  }
  return EMPTY_PROGRESS;
}

export function saveAnonymousProgress(progress: AnonymousProgress): void {
  if (typeof window === 'undefined') return;
  const serialized = JSON.stringify(progress);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Fallback to sessionStorage if localStorage is restricted in an iframe
  }
  try {
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function mergeChapterResult(
  current: AnonymousProgress,
  chapterId: number,
  result: ChapterResultSummary,
  now: number = Date.now()
): AnonymousProgress {
  const prev = current.chapters[chapterId];
  const nextEntry: ChapterProgress = {
    completed: Boolean(prev?.completed || result.passed),
    bestScore: Math.max(prev?.bestScore ?? 0, result.correct),
    totalQuestions: result.total,
    stars: Math.max(prev?.stars ?? 0, result.stars) as 0 | 1 | 2 | 3,
    unlockedBadge: Boolean(prev?.unlockedBadge || result.unlocksBadge),
    completedAt: result.passed ? now : prev?.completedAt ?? now,
  };

  return {
    chapters: {
      ...current.chapters,
      [chapterId]: nextEntry,
    },
  };
}

export function clearAnonymousProgress(): AnonymousProgress {
  if (typeof window !== 'undefined') {
    for (const store of [() => window.localStorage, () => window.sessionStorage]) {
      try {
        store().removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    }
  }
  return { chapters: {} };
}
