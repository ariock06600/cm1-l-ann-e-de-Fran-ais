import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { THEME_BY_ID } from '../data/themes';
import type { Chapter, Exercise } from '../types/curriculum';
import {
  type ChapterResultSummary,
  type ExerciseEvaluation,
  areAllExercisesEvaluated,
  computeChapterResult,
  evaluateChoiceExercise,
  evaluateClassifyExercise,
  evaluateFillBlankExercise,
  evaluateMatchExercise,
  evaluateWordClickExercise,
  findNextUnfinishedExerciseIndex,
  getExerciseQuestionCount,
} from '../utils/exerciseEngine';
import {
  isSoundEnabled,
  playBadgeUnlockSound,
  playSuccessSound,
  playTryAgainSound,
  setSoundEnabled,
} from '../utils/sound';
import { BadgeEmblem } from './BadgeEmblem';
import {
  ChoiceWidget,
  ClassifyWidget,
  FillBlankWidget,
  MatchWidget,
  WordClickWidget,
} from './ExerciseWidgets';

interface ExerciseSessionProps {
  chapter: Chapter;
  onChapterCompleted: (result: ChapterResultSummary) => void;
  onBackToLesson: () => void;
  onGoToBadges: () => void;
  onGoToNextChapter?: () => void;
  nextChapterTitle?: string;
}

type ExerciseAnswerState =
  | Record<number, number>
  | Record<number, number[]>
  | Record<number, string>;

function getExerciseTypeLabel(type: Exercise['type']): string {
  switch (type) {
    case 'choice':
      return 'Quiz interactif';
    case 'word-click':
      return 'Repérage dans la phrase';
    case 'fill-blank':
      return 'Phrases à compléter';
    case 'classify':
      return 'Tri par catégories';
    case 'match':
      return 'Association par paires';
  }
}

export function ExerciseSession({
  chapter,
  onChapterCompleted,
  onBackToLesson,
  onGoToBadges,
  onGoToNextChapter,
  nextChapterTitle,
}: ExerciseSessionProps) {
  const theme = THEME_BY_ID[chapter.themeId];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersByEx, setAnswersByEx] = useState<Record<number, ExerciseAnswerState>>({});
  const [evaluationsByEx, setEvaluationsByEx] = useState<Record<number, ExerciseEvaluation>>({});
  const [finishedSummary, setFinishedSummary] = useState<ChapterResultSummary | null>(null);
  const [latestSummary, setLatestSummary] = useState<ChapterResultSummary | null>(null);
  const [muted, setMuted] = useState(!isSoundEnabled());
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const exercise = chapter.exercises[currentIdx];
  const currentAnswer = answersByEx[currentIdx] ?? {};
  const currentEval = evaluationsByEx[currentIdx] ?? null;
  const questionCount = getExerciseQuestionCount(exercise);
  const completedCount = Object.keys(evaluationsByEx).length;
  const allFiveDone = areAllExercisesEvaluated(chapter.exercises.length, evaluationsByEx);
  const nextUnfinishedIdx = findNextUnfinishedExerciseIndex(
    chapter.exercises.length,
    evaluationsByEx,
    currentIdx
  );

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    setSoundEnabled(!nextMuted);
  };

  const countAnsweredItems = (): number => {
    if (exercise.type === 'word-click') {
      const map = currentAnswer as Record<number, number[]>;
      return exercise.items.filter((_, i) => (map[i]?.length ?? 0) > 0).length;
    }
    if (exercise.type === 'fill-blank') {
      const map = currentAnswer as Record<number, string>;
      return exercise.items.filter((_, i) => (map[i] ?? '').trim().length > 0).length;
    }
    if (exercise.type === 'match') {
      const map = currentAnswer as Record<number, number>;
      return exercise.pairs.filter((_, i) => typeof map[i] === 'number').length;
    }
    const map = currentAnswer as Record<number, number>;
    return exercise.items.filter((_, i) => typeof map[i] === 'number').length;
  };

  const handleValidate = () => {
    const answered = countAnsweredItems();
    if (answered < questionCount) {
      setValidationNotice(
        `Réponds d’abord à toutes les questions (${answered} / ${questionCount}) avant de vérifier.`
      );
      return;
    }
    setValidationNotice(null);

    let result: ExerciseEvaluation;
    switch (exercise.type) {
      case 'choice':
        result = evaluateChoiceExercise(exercise, currentAnswer as Record<number, number>);
        break;
      case 'word-click':
        result = evaluateWordClickExercise(exercise, currentAnswer as Record<number, number[]>);
        break;
      case 'fill-blank':
        result = evaluateFillBlankExercise(exercise, currentAnswer as Record<number, string>);
        break;
      case 'classify':
        result = evaluateClassifyExercise(exercise, currentAnswer as Record<number, number>);
        break;
      case 'match':
        result = evaluateMatchExercise(exercise, currentAnswer as Record<number, number>);
        break;
    }

    const nextEvaluations: Record<number, ExerciseEvaluation> = {
      ...evaluationsByEx,
      [currentIdx]: result,
    };
    setEvaluationsByEx(nextEvaluations);

    // Immediately award the chapter badge and persist progress as soon as all 5 exercises are validated
    if (areAllExercisesEvaluated(chapter.exercises.length, nextEvaluations)) {
      const allEvals = chapter.exercises.map((_, i) => nextEvaluations[i]);
      const summary = computeChapterResult(allEvals);
      setLatestSummary(summary);
      onChapterCompleted(summary);
      if (summary.unlocksBadge) {
        playBadgeUnlockSound();
      } else {
        playTryAgainSound();
      }
    } else if (result.passed) {
      playSuccessSound();
    } else {
      playTryAgainSound();
    }
  };

  const handleRetryExercise = () => {
    setValidationNotice(null);
    setLatestSummary(null);
    setAnswersByEx((prev) => {
      const copy = { ...prev };
      delete copy[currentIdx];
      return copy;
    });
    setEvaluationsByEx((prev) => {
      const copy = { ...prev };
      delete copy[currentIdx];
      return copy;
    });
  };

  const handleOpenVictorySummary = () => {
    setValidationNotice(null);
    const allEvals = chapter.exercises.map(
      (ex, i) =>
        evaluationsByEx[i] ?? { correctCount: 0, totalCount: getExerciseQuestionCount(ex) }
    );
    const summary = computeChapterResult(allEvals);
    setLatestSummary(summary);
    setFinishedSummary(summary);
    onChapterCompleted(summary);
    window.scrollTo(0, 0);
  };

  const handleNextOrFinish = () => {
    setValidationNotice(null);
    if (allFiveDone) {
      handleOpenVictorySummary();
      return;
    }

    if (nextUnfinishedIdx !== -1) {
      setCurrentIdx(nextUnfinishedIdx);
      window.scrollTo(0, 0);
    }
  };

  const handleRestartAll = () => {
    setAnswersByEx({});
    setEvaluationsByEx({});
    setFinishedSummary(null);
    setLatestSummary(null);
    setCurrentIdx(0);
    setValidationNotice(null);
  };

  // =========================================================================
  // Victory / End-of-Chapter Summary Screen
  // =========================================================================
  if (finishedSummary) {
    return (
      <section className="relative bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 text-center space-y-7 overflow-hidden animate-page-enter">
        {/* Playful geometric confetti burst when badge unlocked */}
        {finishedSummary.unlocksBadge && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {[
              { left: '12%', color: theme.palette.primary, delay: '0s' },
              { left: '24%', color: '#F59E0B', delay: '0.08s' },
              { left: '38%', color: '#0D9488', delay: '0.14s' },
              { left: '62%', color: '#DB2777', delay: '0.1s' },
              { left: '76%', color: '#F59E0B', delay: '0.05s' },
              { left: '88%', color: theme.palette.primary, delay: '0.16s' },
            ].map((dot, idx) => (
              <span
                key={idx}
                className="absolute top-0 w-3 h-3 rounded-sm animate-confetti"
                style={{
                  left: dot.left,
                  backgroundColor: dot.color,
                  animationDelay: dot.delay,
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="animate-badge-pop">
            <BadgeEmblem
              icon={chapter.badge.icon}
              themeId={chapter.themeId}
              unlocked={finishedSummary.unlocksBadge}
              size="lg"
              stars={finishedSummary.stars}
            />
          </div>

          <div className="space-y-2 max-w-xl">
            <p className="text-sm font-bold" style={{ color: theme.palette.primary }}>
              {finishedSummary.unlocksBadge
                ? 'Badge débloqué !'
                : 'Encore un petit effort pour débloquer le badge'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950">
              {finishedSummary.unlocksBadge
                ? chapter.badge.name
                : 'Continue, tu progresses déjà !'}
            </h2>
            <p className="text-base text-slate-600">
              {finishedSummary.unlocksBadge
                ? `« ${chapter.badge.motto} »`
                : 'Atteins au moins 60 % de bonnes réponses sur les 5 exercices pour remporter le badge du chapitre.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 py-3 px-6 rounded-xl bg-slate-50 border border-slate-200 text-sm">
            <div>
              <span className="text-slate-500">Score : </span>
              <strong className="font-bold text-slate-950 tabular-nums">
                {finishedSummary.correct} / {finishedSummary.total} ({finishedSummary.percentage} %)
              </strong>
            </div>
            <div className="inline-flex items-center gap-1 font-bold text-amber-700 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>{finishedSummary.stars} / 3 étoiles</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Refaire les 5 exercices</span>
            </button>

            <button
              type="button"
              onClick={onGoToBadges}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Voir mes badges</span>
            </button>

            {onGoToNextChapter && nextChapterTitle && (
              <button
                type="button"
                onClick={onGoToNextChapter}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-xl transition-colors"
                style={{ backgroundColor: theme.palette.primary }}
              >
                <span>Chapitre suivant</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // Active Exercise Workspace (Exercises 1 to 5)
  // =========================================================================
  return (
    <div className="space-y-6">
      {/* 5-Exercise Step Navigation Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          role="tablist"
          aria-label="Progression des 5 exercices"
        >
          {chapter.exercises.map((ex, idx) => {
            const evalItem = evaluationsByEx[idx];
            const isCurrent = idx === currentIdx;
            const isDone = Boolean(evalItem);

            return (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => {
                  setValidationNotice(null);
                  setCurrentIdx(idx);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl border-2 transition-all whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'text-white'
                    : isDone
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
                style={
                  isCurrent
                    ? {
                        backgroundColor: theme.palette.primary,
                        borderColor: theme.palette.primary,
                      }
                    : undefined
                }
              >
                {isDone && !isCurrent && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                )}
                <span className="tabular-nums">Ex. {idx + 1}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {allFiveDone ? (
            <button
              type="button"
              onClick={handleOpenVictorySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-bold text-white rounded-lg whitespace-nowrap"
              style={{ backgroundColor: theme.palette.primary }}
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Voir mon badge</span>
            </button>
          ) : (
            <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
              {completedCount} / {chapter.exercises.length} validés
            </span>
          )}
          <button
            type="button"
            onClick={onBackToLesson}
            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-950 underline underline-offset-4 whitespace-nowrap"
          >
            Relire la leçon
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Activer les effets sonores' : 'Couper les effets sonores'}
            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Active Exercise Card */}
      <section
        key={exercise.id}
        className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 space-y-6 animate-slide-enter"
      >
          <div className="space-y-1.5">
            <p className="text-xs font-bold tabular-nums" style={{ color: theme.palette.text }}>
              Exercice {currentIdx + 1} sur 5 · {getExerciseTypeLabel(exercise.type)} ·{' '}
              {questionCount} questions
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-950">{exercise.title}</h2>
            <p className="text-sm sm:text-base text-slate-600">{exercise.instruction}</p>
          </div>

          {/* Render the corresponding interactive widget */}
          {exercise.type === 'choice' && (
            <ChoiceWidget
              exercise={exercise}
              palette={theme.palette}
              answers={(currentAnswer as Record<number, number>) ?? {}}
              evaluation={currentEval}
              onChange={(itemIdx, optIdx) => {
                setValidationNotice(null);
                setAnswersByEx((prev) => ({
                  ...prev,
                  [currentIdx]: {
                    ...((prev[currentIdx] as Record<number, number>) ?? {}),
                    [itemIdx]: optIdx,
                  },
                }));
              }}
            />
          )}

          {exercise.type === 'word-click' && (
            <WordClickWidget
              exercise={exercise}
              palette={theme.palette}
              answers={(currentAnswer as Record<number, number[]>) ?? {}}
              evaluation={currentEval}
              onToggleWord={(itemIdx, wordIdx) => {
                setValidationNotice(null);
                setAnswersByEx((prev) => {
                  const prevMap = (prev[currentIdx] as Record<number, number[]>) ?? {};
                  const existing = prevMap[itemIdx] ?? [];
                  const nextList = existing.includes(wordIdx)
                    ? existing.filter((w) => w !== wordIdx)
                    : [...existing, wordIdx];
                  return {
                    ...prev,
                    [currentIdx]: { ...prevMap, [itemIdx]: nextList },
                  };
                });
              }}
            />
          )}

          {exercise.type === 'fill-blank' && (
            <FillBlankWidget
              exercise={exercise}
              palette={theme.palette}
              answers={(currentAnswer as Record<number, string>) ?? {}}
              evaluation={currentEval}
              onChange={(itemIdx, val) => {
                setValidationNotice(null);
                setAnswersByEx((prev) => ({
                  ...prev,
                  [currentIdx]: {
                    ...((prev[currentIdx] as Record<number, string>) ?? {}),
                    [itemIdx]: val,
                  },
                }));
              }}
            />
          )}

          {exercise.type === 'classify' && (
            <ClassifyWidget
              exercise={exercise}
              palette={theme.palette}
              answers={(currentAnswer as Record<number, number>) ?? {}}
              evaluation={currentEval}
              onAssign={(itemIdx, catIdx) => {
                setValidationNotice(null);
                setAnswersByEx((prev) => ({
                  ...prev,
                  [currentIdx]: {
                    ...((prev[currentIdx] as Record<number, number>) ?? {}),
                    [itemIdx]: catIdx,
                  },
                }));
              }}
            />
          )}

          {exercise.type === 'match' && (
            <MatchWidget
              exercise={exercise}
              palette={theme.palette}
              answers={(currentAnswer as Record<number, number>) ?? {}}
              evaluation={currentEval}
              onMatch={(leftIdx, rightPairIdx) => {
                setValidationNotice(null);
                setAnswersByEx((prev) => ({
                  ...prev,
                  [currentIdx]: {
                    ...((prev[currentIdx] as Record<number, number>) ?? {}),
                    [leftIdx]: rightPairIdx,
                  },
                }));
              }}
            />
          )}

          {/* Inline validation notice if student missed an item */}
          {validationNotice && (
            <p
              role="alert"
              className="text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3"
            >
              {validationNotice}
            </p>
          )}

          {/* Immediate badge unlock announcement as soon as all 5 exercises are validated */}
          {allFiveDone && latestSummary && (
            <div
              role="status"
              className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                latestSummary.unlocksBadge
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              <div className="flex items-start gap-2.5 text-sm">
                <Award className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    {latestSummary.unlocksBadge
                      ? `Bravo ! Badge « ${chapter.badge.name} » débloqué !`
                      : `Les 5 exercices sont terminés (${latestSummary.percentage} %)`}
                  </p>
                  <p className="text-xs opacity-90">
                    {latestSummary.unlocksBadge
                      ? `Score du chapitre : ${latestSummary.correct} / ${latestSummary.total} (${latestSummary.percentage} %) · ${latestSummary.stars} / 3 étoiles enregistrées.`
                      : 'Atteins au moins 60 % en réessayant un exercice pour débloquer le badge du chapitre.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            {currentEval ? (
              <>
                <div className="text-sm font-bold text-slate-900 tabular-nums">
                  Résultat : {currentEval.correctCount} / {currentEval.totalCount} bonnes réponses
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetryExercise}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Réessayer</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextOrFinish}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-xl transition-transform active:scale-[0.98] whitespace-nowrap"
                    style={{ backgroundColor: theme.palette.primary }}
                  >
                    <span>
                      {allFiveDone
                        ? 'Terminer et voir mon badge'
                        : nextUnfinishedIdx === currentIdx + 1
                        ? `Exercice suivant (${nextUnfinishedIdx + 1}/5)`
                        : `Compléter l’exercice ${nextUnfinishedIdx + 1} (${completedCount}/5 faits)`}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
                  Réponses complétées : {countAnsweredItems()} / {questionCount}
                </p>
                <button
                  type="button"
                  onClick={handleValidate}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold text-white rounded-xl transition-transform active:scale-[0.98] whitespace-nowrap"
                  style={{ backgroundColor: theme.palette.primary }}
                >
                  <span>Vérifier mes réponses</span>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
      </section>
    </div>
  );
}
