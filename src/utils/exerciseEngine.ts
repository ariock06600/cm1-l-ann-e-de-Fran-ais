import type {
  AnonymousProgress,
  Chapter,
  ChoiceExercise,
  ClassifyExercise,
  Exercise,
  FillBlankExercise,
  MatchExercise,
  MilestoneBadge,
  ThemeId,
  WordClickExercise,
} from '../types/curriculum';

export interface SentenceToken {
  text: string;
  isWord: boolean;
  wordIndex: number; // -1 for punctuation/spaces
}

export interface ItemEvaluation {
  correct: boolean;
  explanation: string;
  expectedLabel?: string;
}

export interface ExerciseEvaluation {
  correctCount: number;
  totalCount: number;
  passed: boolean;
  itemResults: ItemEvaluation[];
}

export interface ChapterResultSummary {
  correct: number;
  total: number;
  percentage: number;
  passed: boolean;
  stars: 0 | 1 | 2 | 3;
  unlocksBadge: boolean;
}

/**
 * Normalizes French student text inputs so minor casing, apostrophe, or spacing
 * differences do not unfairly penalize a CM1 learner.
 */
export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/\s+/g, ' ');
}

/**
 * Splits a French sentence into clickable word tokens and non-word tokens
 * (spaces, punctuation, guillemets). Handles contractions like "l'" and
 * hyphenated words cleanly.
 */
export function tokenizeSentence(sentence: string): SentenceToken[] {
  const regex = /([A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+(?:-[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+)*)|([^A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+)/g;
  const tokens: SentenceToken[] = [];
  let wordCounter = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(sentence)) !== null) {
    if (match[1]) {
      tokens.push({
        text: match[1],
        isWord: true,
        wordIndex: wordCounter++,
      });
    } else if (match[2]) {
      tokens.push({
        text: match[2],
        isWord: false,
        wordIndex: -1,
      });
    }
  }
  return tokens;
}

/**
 * Resolves the exact target word indices inside a tokenized sentence.
 * Supports multi-word targets or repeated words by matching in order.
 */
export function resolveTargetWordIndices(sentence: string, targetWords: string[]): number[] {
  const tokens = tokenizeSentence(sentence).filter((t) => t.isWord);
  const used = new Set<number>();
  const indices: number[] = [];

  for (const rawTarget of targetWords) {
    const parts = tokenizeSentence(rawTarget)
      .filter((t) => t.isWord)
      .map((t) => normalizeAnswer(t.text));

    if (parts.length === 0) continue;

    if (parts.length === 1) {
      const targetNorm = parts[0];
      const found = tokens.find(
        (tok) => !used.has(tok.wordIndex) && normalizeAnswer(tok.text) === targetNorm
      );
      if (found) {
        used.add(found.wordIndex);
        indices.push(found.wordIndex);
      }
    } else {
      // Match contiguous sequence of words
      for (let i = 0; i <= tokens.length - parts.length; i++) {
        let matchesAll = true;
        for (let j = 0; j < parts.length; j++) {
          if (
            used.has(tokens[i + j].wordIndex) ||
            normalizeAnswer(tokens[i + j].text) !== parts[j]
          ) {
            matchesAll = false;
            break;
          }
        }
        if (matchesAll) {
          for (let j = 0; j < parts.length; j++) {
            used.add(tokens[i + j].wordIndex);
            indices.push(tokens[i + j].wordIndex);
          }
          break;
        }
      }
    }
  }

  return indices.sort((a, b) => a - b);
}

export function evaluateChoiceExercise(
  exercise: ChoiceExercise,
  selectedIndices: Record<number, number>
): ExerciseEvaluation {
  const itemResults: ItemEvaluation[] = exercise.items.map((item, idx) => {
    const picked = selectedIndices[idx];
    const correct = picked === item.correctIndex;
    return {
      correct,
      explanation: item.explanation,
      expectedLabel: item.options[item.correctIndex],
    };
  });

  const correctCount = itemResults.filter((r) => r.correct).length;
  const totalCount = itemResults.length;
  return {
    correctCount,
    totalCount,
    passed: correctCount >= Math.ceil(totalCount * 0.6),
    itemResults,
  };
}

export function evaluateWordClickExercise(
  exercise: WordClickExercise,
  selectedByItem: Record<number, number[]>
): ExerciseEvaluation {
  const itemResults: ItemEvaluation[] = exercise.items.map((item, idx) => {
    const expected = resolveTargetWordIndices(item.sentence, item.targetWords);
    const chosen = [...(selectedByItem[idx] ?? [])].sort((a, b) => a - b);
    const correct =
      expected.length > 0 &&
      expected.length === chosen.length &&
      expected.every((val, i) => val === chosen[i]);

    return {
      correct,
      explanation: item.explanation,
      expectedLabel: item.targetWords.join(', '),
    };
  });

  const correctCount = itemResults.filter((r) => r.correct).length;
  const totalCount = itemResults.length;
  return {
    correctCount,
    totalCount,
    passed: correctCount >= Math.ceil(totalCount * 0.6),
    itemResults,
  };
}

export function evaluateFillBlankExercise(
  exercise: FillBlankExercise,
  answers: Record<number, string>
): ExerciseEvaluation {
  const itemResults: ItemEvaluation[] = exercise.items.map((item, idx) => {
    const userNorm = normalizeAnswer(answers[idx] ?? '');
    const accepted = [item.answer, ...(item.acceptedAnswers ?? [])].map(normalizeAnswer);
    const correct = userNorm.length > 0 && accepted.includes(userNorm);
    return {
      correct,
      explanation: item.explanation,
      expectedLabel: item.answer,
    };
  });

  const correctCount = itemResults.filter((r) => r.correct).length;
  const totalCount = itemResults.length;
  return {
    correctCount,
    totalCount,
    passed: correctCount >= Math.ceil(totalCount * 0.6),
    itemResults,
  };
}

export function evaluateClassifyExercise(
  exercise: ClassifyExercise,
  assignedCategories: Record<number, number>
): ExerciseEvaluation {
  const itemResults: ItemEvaluation[] = exercise.items.map((item, idx) => {
    const correct = assignedCategories[idx] === item.categoryIndex;
    return {
      correct,
      explanation: item.explanation,
      expectedLabel: exercise.categories[item.categoryIndex],
    };
  });

  const correctCount = itemResults.filter((r) => r.correct).length;
  const totalCount = itemResults.length;
  return {
    correctCount,
    totalCount,
    passed: correctCount >= Math.ceil(totalCount * 0.6),
    itemResults,
  };
}

export function evaluateMatchExercise(
  exercise: MatchExercise,
  matchedRightIndexByLeft: Record<number, number>
): ExerciseEvaluation {
  const itemResults: ItemEvaluation[] = exercise.pairs.map((pair, leftIdx) => {
    const chosenRightIdx = matchedRightIndexByLeft[leftIdx];
    const correct = chosenRightIdx === leftIdx;
    return {
      correct,
      explanation: pair.explanation ?? `${pair.left} → ${pair.right}`,
      expectedLabel: pair.right,
    };
  });

  const correctCount = itemResults.filter((r) => r.correct).length;
  const totalCount = itemResults.length;
  return {
    correctCount,
    totalCount,
    passed: correctCount >= Math.ceil(totalCount * 0.6),
    itemResults,
  };
}

/**
 * Deterministic shuffle for right-hand match options based on exercise id so
 * order is mixed for students yet stable across re-renders.
 */
export function getDeterministicRightOrder(exerciseId: string, count: number): number[] {
  const indices = Array.from({ length: count }, (_, i) => i);
  if (count <= 1) return indices;

  let seed = 0;
  for (let i = 0; i < exerciseId.length; i++) {
    seed = (seed * 31 + exerciseId.charCodeAt(i)) % 1000003;
  }

  for (let i = count - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    const j = seed % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  // Ensure it's not strictly identical to [0, 1, ..., n-1]
  if (indices.every((v, i) => v === i) && count >= 2) {
    const first = indices.shift()!;
    indices.push(first);
  }

  return indices;
}

export function getExerciseQuestionCount(exercise: Exercise): number {
  switch (exercise.type) {
    case 'choice':
    case 'word-click':
    case 'fill-blank':
    case 'classify':
      return exercise.items.length;
    case 'match':
      return exercise.pairs.length;
  }
}

export function computeChapterResult(
  evaluations: Array<{ correctCount: number; totalCount: number }>
): ChapterResultSummary {
  const correct = evaluations.reduce((sum, e) => sum + e.correctCount, 0);
  const total = evaluations.reduce((sum, e) => sum + e.totalCount, 0);
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  let stars: 0 | 1 | 2 | 3 = 0;
  if (percentage >= 92) {
    stars = 3;
  } else if (percentage >= 78) {
    stars = 2;
  } else if (percentage >= 60) {
    stars = 1;
  }

  const passed = percentage >= 60;
  return {
    correct,
    total,
    percentage,
    passed,
    stars,
    unlocksBadge: passed,
  };
}

/**
 * Returns true only when every exercise index 0..totalExercises-1 has been evaluated.
 */
export function areAllExercisesEvaluated(
  totalExercises: number,
  evaluationsByIndex: Record<number, { correctCount: number; totalCount: number }>
): boolean {
  if (totalExercises <= 0) return false;
  for (let i = 0; i < totalExercises; i++) {
    if (!evaluationsByIndex[i]) return false;
  }
  return true;
}

/**
 * Finds the next exercise index that has not yet been evaluated, searching forward
 * from currentIdx + 1 first and wrapping around from 0 if needed. Returns -1 when all are done.
 */
export function findNextUnfinishedExerciseIndex(
  totalExercises: number,
  evaluationsByIndex: Record<number, { correctCount: number; totalCount: number }>,
  currentIdx: number
): number {
  for (let offset = 1; offset <= totalExercises; offset++) {
    const candidate = (currentIdx + offset) % totalExercises;
    if (!evaluationsByIndex[candidate]) {
      return candidate;
    }
  }
  return -1;
}

export function computeThemeStats(
  themeId: ThemeId,
  allChapters: Chapter[],
  progress: AnonymousProgress
): {
  totalChapters: number;
  completedChapters: number;
  unlockedBadges: number;
  earnedStars: number;
  maxStars: number;
  percentage: number;
} {
  const themeChapters = allChapters.filter((c) => c.themeId === themeId);
  let completedChapters = 0;
  let unlockedBadges = 0;
  let earnedStars = 0;

  for (const ch of themeChapters) {
    const p = progress.chapters[ch.id];
    if (p?.completed) completedChapters++;
    if (p?.unlockedBadge) unlockedBadges++;
    if (p?.stars) earnedStars += p.stars;
  }

  const totalChapters = themeChapters.length;
  return {
    totalChapters,
    completedChapters,
    unlockedBadges,
    earnedStars,
    maxStars: totalChapters * 3,
    percentage: totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0,
  };
}

export function computeMilestoneBadges(
  allChapters: Chapter[],
  progress: AnonymousProgress
): MilestoneBadge[] {
  const completedCount = Object.values(progress.chapters).filter((c) => c.completed).length;
  const totalStars = Object.values(progress.chapters).reduce((sum, c) => sum + c.stars, 0);

  const gStats = computeThemeStats('grammaire', allChapters, progress);
  const cStats = computeThemeStats('conjugaison', allChapters, progress);
  const oStats = computeThemeStats('orthographe', allChapters, progress);
  const lStats = computeThemeStats('lexique', allChapters, progress);

  return [
    {
      id: 'milestone-first',
      name: 'Premier Pas Bienveillant',
      description: 'Réussir ton tout premier chapitre de CM1.',
      icon: 'heart',
      unlocked: completedCount >= 1,
      current: Math.min(completedCount, 1),
      target: 1,
    },
    {
      id: 'milestone-five',
      name: 'Sentinelle de la Cour',
      description: 'Compléter 5 chapitres avec succès.',
      icon: 'shield',
      unlocked: completedCount >= 5,
      current: Math.min(completedCount, 5),
      target: 5,
    },
    {
      id: 'milestone-fifteen',
      name: 'Ambassadeur du Respect',
      description: 'Compléter 15 chapitres de français.',
      icon: 'users',
      unlocked: completedCount >= 15,
      current: Math.min(completedCount, 15),
      target: 15,
    },
    {
      id: 'milestone-stars',
      name: 'Pluie d’Étoiles',
      description: 'Récolter au moins 30 étoiles sur ton parcours.',
      icon: 'star',
      unlocked: totalStars >= 30,
      current: Math.min(totalStars, 30),
      target: 30,
    },
    {
      id: 'master-grammaire',
      name: 'Maître de la Grammaire',
      description: 'Réussir les 16 chapitres de Grammaire.',
      icon: 'book',
      themeId: 'grammaire',
      unlocked: gStats.completedChapters >= gStats.totalChapters && gStats.totalChapters > 0,
      current: gStats.completedChapters,
      target: gStats.totalChapters,
    },
    {
      id: 'master-conjugaison',
      name: 'Capitaine de la Conjugaison',
      description: 'Réussir les 17 chapitres de Conjugaison.',
      icon: 'compass',
      themeId: 'conjugaison',
      unlocked: cStats.completedChapters >= cStats.totalChapters && cStats.totalChapters > 0,
      current: cStats.completedChapters,
      target: cStats.totalChapters,
    },
    {
      id: 'master-orthographe',
      name: 'Gardien de l’Orthographe',
      description: 'Réussir les 15 chapitres d’Orthographe.',
      icon: 'feather',
      themeId: 'orthographe',
      unlocked: oStats.completedChapters >= oStats.totalChapters && oStats.totalChapters > 0,
      current: oStats.completedChapters,
      target: oStats.totalChapters,
    },
    {
      id: 'master-lexique',
      name: 'Explorateur du Lexique',
      description: 'Réussir les 20 chapitres de Lexique.',
      icon: 'tree',
      themeId: 'lexique',
      unlocked: lStats.completedChapters >= lStats.totalChapters && lStats.totalChapters > 0,
      current: lStats.completedChapters,
      target: lStats.totalChapters,
    },
  ];
}

/**
 * Validates that a chapter meets every structural and pedagogical invariant:
 * - Non-empty lesson
 * - Exactly 5 exercises
 * - Every exercise has strictly more than 1 question (> 1)
 * - Every answer index / target word / category index is valid
 */
export function validateChapterIntegrity(chapter: Chapter): string[] {
  const errors: string[] = [];

  if (!chapter.title.trim()) errors.push(`Ch ${chapter.id}: missing title`);
  if (!chapter.lesson.intro.trim()) errors.push(`Ch ${chapter.id}: missing lesson intro`);
  if (chapter.lesson.rules.length === 0) errors.push(`Ch ${chapter.id}: no lesson rules`);
  if (chapter.lesson.examples.length === 0) errors.push(`Ch ${chapter.id}: no lesson examples`);
  if (!chapter.lesson.civicNote.trim()) errors.push(`Ch ${chapter.id}: missing civic note`);

  if (chapter.exercises.length !== 5) {
    errors.push(`Ch ${chapter.id}: expected 5 exercises, found ${chapter.exercises.length}`);
  }

  chapter.exercises.forEach((ex, exIdx) => {
    const count = getExerciseQuestionCount(ex);
    if (count < 2) {
      errors.push(`Ch ${chapter.id} Ex ${exIdx + 1}: must have > 1 question, found ${count}`);
    }

    if (ex.type === 'choice') {
      ex.items.forEach((item, i) => {
        if (item.correctIndex < 0 || item.correctIndex >= item.options.length) {
          errors.push(`Ch ${chapter.id} Ex ${exIdx + 1} Q${i + 1}: invalid correctIndex`);
        }
      });
    } else if (ex.type === 'word-click') {
      ex.items.forEach((item, i) => {
        const resolved = resolveTargetWordIndices(item.sentence, item.targetWords);
        if (resolved.length === 0) {
          errors.push(
            `Ch ${chapter.id} Ex ${exIdx + 1} Q${i + 1}: targetWords [${item.targetWords.join(
              ', '
            )}] not found in "${item.sentence}"`
          );
        }
      });
    } else if (ex.type === 'fill-blank') {
      ex.items.forEach((item, i) => {
        if (!item.answer.trim()) {
          errors.push(`Ch ${chapter.id} Ex ${exIdx + 1} Q${i + 1}: empty answer`);
        }
        if (item.choices && item.choices.length > 0) {
          const found = item.choices.some(
            (c) => normalizeAnswer(c) === normalizeAnswer(item.answer)
          );
          if (!found) {
            errors.push(
              `Ch ${chapter.id} Ex ${exIdx + 1} Q${i + 1}: answer "${item.answer}" not in choices`
            );
          }
        }
      });
    } else if (ex.type === 'classify') {
      if (ex.categories.length < 2) {
        errors.push(`Ch ${chapter.id} Ex ${exIdx + 1}: need at least 2 categories`);
      }
      ex.items.forEach((item, i) => {
        if (item.categoryIndex < 0 || item.categoryIndex >= ex.categories.length) {
          errors.push(`Ch ${chapter.id} Ex ${exIdx + 1} Q${i + 1}: invalid categoryIndex`);
        }
      });
    } else if (ex.type === 'match') {
      if (ex.pairs.length < 2) {
        errors.push(`Ch ${chapter.id} Ex ${exIdx + 1}: need at least 2 pairs`);
      }
    }
  });

  return errors;
}
