import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CHAPTERS, THEMES } from '../data/index';
import {
  areAllExercisesEvaluated,
  computeChapterResult,
  computeMilestoneBadges,
  computeThemeStats,
  evaluateChoiceExercise,
  evaluateClassifyExercise,
  evaluateFillBlankExercise,
  evaluateMatchExercise,
  evaluateWordClickExercise,
  findNextUnfinishedExerciseIndex,
  getDeterministicRightOrder,
  resolveTargetWordIndices,
  tokenizeSentence,
  validateChapterIntegrity,
} from './exerciseEngine';
import { EMPTY_PROGRESS, mergeChapterResult } from './storage';

test('curriculum contains all 68 CM1 chapters numbered 1 to 68 across the 4 themes', () => {
  assert.equal(ALL_CHAPTERS.length, 68);
  assert.equal(THEMES.length, 4);

  const ids = ALL_CHAPTERS.map((c) => c.id);
  for (let expected = 1; expected <= 68; expected++) {
    assert.equal(ids[expected - 1], expected, `Expected chapter ${expected} at index ${expected - 1}`);
  }

  assert.equal(ALL_CHAPTERS.filter((c) => c.themeId === 'grammaire').length, 16);
  assert.equal(ALL_CHAPTERS.filter((c) => c.themeId === 'conjugaison').length, 17);
  assert.equal(ALL_CHAPTERS.filter((c) => c.themeId === 'orthographe').length, 15);
  assert.equal(ALL_CHAPTERS.filter((c) => c.themeId === 'lexique').length, 20);
});

test('every single one of the 68 chapters passes strict integrity validation (lesson + 5 multi-question exercises)', () => {
  const allErrors: string[] = [];
  for (const chapter of ALL_CHAPTERS) {
    const errors = validateChapterIntegrity(chapter);
    allErrors.push(...errors);
  }
  assert.deepEqual(allErrors, [], `Integrity errors found:\n${allErrors.join('\n')}`);
});

test('every chapter subsection matches its theme subsection list', () => {
  const themeMap = new Map(THEMES.map((t) => [t.id, t]));
  for (const chapter of ALL_CHAPTERS) {
    const theme = themeMap.get(chapter.themeId);
    assert.ok(theme, `Unknown theme ${chapter.themeId}`);
    assert.ok(
      theme.subsections.includes(chapter.subsection),
      `Chapter ${chapter.id} subsection "${chapter.subsection}" not in ${theme.title} subsections`
    );
  }
});

test('sentence tokenization and word-click target resolution handle French accents and apostrophes', () => {
  const sentence = 'Aujourd’hui, nous écoutons l’élève courageux !';
  const tokens = tokenizeSentence(sentence);
  const words = tokens.filter((t) => t.isWord).map((t) => t.text);
  assert.deepEqual(words, ['Aujourd', 'hui', 'nous', 'écoutons', 'l', 'élève', 'courageux']);

  const targetIndices = resolveTargetWordIndices(sentence, ['Aujourd’hui', 'courageux']);
  assert.deepEqual(targetIndices, [0, 1, 6]);
});

test('all 5 exercise evaluators score accurately', () => {
  const ch1 = ALL_CHAPTERS[0];

  // Choice
  const ex1 = ch1.exercises[0];
  assert.equal(ex1.type, 'choice');
  const choicePerfect = evaluateChoiceExercise(ex1, { 0: 1, 1: 2, 2: 0 });
  assert.equal(choicePerfect.correctCount, 3);
  assert.equal(choicePerfect.passed, true);

  // Classify
  const ex2 = ch1.exercises[1];
  assert.equal(ex2.type, 'classify');
  const classifyPerfect = evaluateClassifyExercise(ex2, { 0: 0, 1: 1, 2: 2, 3: 2 });
  assert.equal(classifyPerfect.correctCount, 4);
  assert.equal(classifyPerfect.passed, true);

  // Word-click
  const ex3 = ch1.exercises[2];
  assert.equal(ex3.type, 'word-click');
  const wcPerfect = evaluateWordClickExercise(ex3, { 0: [0], 1: [0], 2: [0] });
  assert.equal(wcPerfect.correctCount, 3);
  assert.equal(wcPerfect.passed, true);

  // Fill-blank (case & apostrophe tolerant)
  const ex4 = ch1.exercises[3];
  assert.equal(ex4.type, 'fill-blank');
  const fbPerfect = evaluateFillBlankExercise(ex4, { 0: 'comment', 1: ' parle ', 2: '.' });
  assert.equal(fbPerfect.correctCount, 3);
  assert.equal(fbPerfect.passed, true);

  // Match
  const ex5 = ch1.exercises[4];
  assert.equal(ex5.type, 'match');
  const matchPerfect = evaluateMatchExercise(ex5, { 0: 0, 1: 1, 2: 2 });
  assert.equal(matchPerfect.correctCount, 3);
  assert.equal(matchPerfect.passed, true);
});

test('deterministic match shuffle is stable and non-trivial', () => {
  const orderA = getDeterministicRightOrder('ch1-ex5', 3);
  const orderB = getDeterministicRightOrder('ch1-ex5', 3);
  assert.deepEqual(orderA, orderB);
  assert.equal(orderA.length, 3);
  assert.ok(!orderA.every((v, i) => v === i), 'Shuffle should not leave identity order');
});

test('chapter scoring, star tiers, anonymous progress merge, and milestone badges work deterministically', () => {
  const high = computeChapterResult([
    { correctCount: 3, totalCount: 3 },
    { correctCount: 4, totalCount: 4 },
    { correctCount: 3, totalCount: 3 },
    { correctCount: 3, totalCount: 3 },
    { correctCount: 3, totalCount: 3 },
  ]);
  assert.equal(high.percentage, 100);
  assert.equal(high.stars, 3);
  assert.equal(high.unlocksBadge, true);

  const low = computeChapterResult([{ correctCount: 1, totalCount: 5 }]);
  assert.equal(low.passed, false);
  assert.equal(low.stars, 0);
  assert.equal(low.unlocksBadge, false);

  const nextProgress = mergeChapterResult(EMPTY_PROGRESS, 1, high, 123456);
  assert.equal(nextProgress.chapters[1].unlockedBadge, true);
  assert.equal(nextProgress.chapters[1].stars, 3);

  const stats = computeThemeStats('grammaire', ALL_CHAPTERS, nextProgress);
  assert.equal(stats.completedChapters, 1);
  assert.equal(stats.totalChapters, 16);

  const milestones = computeMilestoneBadges(ALL_CHAPTERS, nextProgress);
  const firstStep = milestones.find((m) => m.id === 'milestone-first');
  assert.equal(firstStep?.unlocked, true);
});

test('areAllExercisesEvaluated and findNextUnfinishedExerciseIndex handle in-order and out-of-order completion', () => {
  const partial = {
    0: { correctCount: 3, totalCount: 3 },
    1: { correctCount: 4, totalCount: 4 },
    3: { correctCount: 3, totalCount: 3 },
    4: { correctCount: 3, totalCount: 3 },
  };
  // Missing index 2 even though index 4 (Ex 5) is done!
  assert.equal(areAllExercisesEvaluated(5, partial), false);
  assert.equal(findNextUnfinishedExerciseIndex(5, partial, 4), 2);
  assert.equal(findNextUnfinishedExerciseIndex(5, partial, 1), 2);

  const complete = { ...partial, 2: { correctCount: 3, totalCount: 3 } };
  assert.equal(areAllExercisesEvaluated(5, complete), true);
  assert.equal(findNextUnfinishedExerciseIndex(5, complete, 2), -1);
});
