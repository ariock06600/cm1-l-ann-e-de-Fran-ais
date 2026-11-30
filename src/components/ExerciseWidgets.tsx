import { CheckCircle2, XCircle } from 'lucide-react';
import type {
  ChoiceExercise,
  ClassifyExercise,
  FillBlankExercise,
  MatchExercise,
  ThemePalette,
  WordClickExercise,
} from '../types/curriculum';
import {
  type ExerciseEvaluation,
  getDeterministicRightOrder,
  resolveTargetWordIndices,
  tokenizeSentence,
} from '../utils/exerciseEngine';
import { playTapSound } from '../utils/sound';

// =============================================================================
// 1. CHOICE WIDGET (Multi-question QCM)
// =============================================================================
interface ChoiceWidgetProps {
  exercise: ChoiceExercise;
  palette: ThemePalette;
  answers: Record<number, number>;
  evaluation: ExerciseEvaluation | null;
  onChange: (itemIdx: number, optionIdx: number) => void;
}

export function ChoiceWidget({
  exercise,
  palette,
  answers,
  evaluation,
  onChange,
}: ChoiceWidgetProps) {
  return (
    <div className="space-y-5">
      {exercise.items.map((item, idx) => {
        const picked = answers[idx];
        const result = evaluation?.itemResults[idx];

        return (
          <div
            key={idx}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
          >
            <p className="text-sm sm:text-base font-semibold text-slate-900">
              <span className="text-slate-500 mr-2 tabular-nums">Question {idx + 1}.</span>
              {item.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {item.options.map((opt, optIdx) => {
                const isSelected = picked === optIdx;
                const isRightOption = evaluation && optIdx === item.correctIndex;
                const isWrongSelection = evaluation && isSelected && optIdx !== item.correctIndex;

                let styleClasses =
                  'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                let customStyle: React.CSSProperties | undefined;

                if (isRightOption) {
                  styleClasses = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                } else if (isWrongSelection) {
                  styleClasses = 'bg-rose-50 border-rose-400 text-rose-900';
                } else if (isSelected) {
                  styleClasses = 'font-bold text-slate-950';
                  customStyle = {
                    backgroundColor: palette.softBg,
                    borderColor: palette.primary,
                  };
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={Boolean(evaluation)}
                    onClick={() => {
                      playTapSound();
                      onChange(idx, optIdx);
                    }}
                    className={`min-h-[44px] px-4 py-2.5 text-left text-sm rounded-xl border-2 transition-all ${styleClasses}`}
                    style={customStyle}
                    aria-pressed={isSelected}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {result && <ItemFeedback result={result} />}
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// 2. WORD-CLICK WIDGET (Click target words directly in sentences)
// =============================================================================
interface WordClickWidgetProps {
  exercise: WordClickExercise;
  palette: ThemePalette;
  answers: Record<number, number[]>;
  evaluation: ExerciseEvaluation | null;
  onToggleWord: (itemIdx: number, wordIdx: number) => void;
}

export function WordClickWidget({
  exercise,
  palette,
  answers,
  evaluation,
  onToggleWord,
}: WordClickWidgetProps) {
  return (
    <div className="space-y-5">
      {exercise.items.map((item, idx) => {
        const tokens = tokenizeSentence(item.sentence);
        const chosen = answers[idx] ?? [];
        const expected = resolveTargetWordIndices(item.sentence, item.targetWords);
        const result = evaluation?.itemResults[idx];

        return (
          <div
            key={idx}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-semibold tabular-nums">Phrase {idx + 1}</span>
              <span>
                {expected.length > 1
                  ? `Clique sur ${expected.length} mots`
                  : 'Clique sur le bon mot'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 leading-relaxed text-base sm:text-lg text-slate-900">
              {tokens.map((tok, tIdx) => {
                if (!tok.isWord) {
                  return (
                    <span key={tIdx} className="whitespace-pre">
                      {tok.text}
                    </span>
                  );
                }

                const isSelected = chosen.includes(tok.wordIndex);
                const isTarget = expected.includes(tok.wordIndex);

                let btnClass =
                  'bg-white border-slate-200 text-slate-900 hover:border-slate-400';
                let customStyle: React.CSSProperties | undefined;

                if (evaluation) {
                  if (isTarget && isSelected) {
                    btnClass = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isTarget && !isSelected) {
                    btnClass =
                      'bg-emerald-50 border-emerald-500 border-dashed text-emerald-900 font-bold';
                  } else if (!isTarget && isSelected) {
                    btnClass = 'bg-rose-100 border-rose-400 text-rose-900 line-through';
                  }
                } else if (isSelected) {
                  btnClass = 'font-bold text-slate-950';
                  customStyle = {
                    backgroundColor: palette.softBg,
                    borderColor: palette.primary,
                  };
                }

                return (
                  <button
                    key={tIdx}
                    type="button"
                    disabled={Boolean(evaluation)}
                    onClick={() => {
                      playTapSound();
                      onToggleWord(idx, tok.wordIndex);
                    }}
                    className={`inline-flex items-center px-2.5 py-1 mx-0.5 rounded-lg border-2 text-base transition-all active:scale-95 ${btnClass}`}
                    style={customStyle}
                    aria-pressed={isSelected}
                    aria-label={`Phrase ${idx + 1}, mot ${tok.text}`}
                  >
                    {tok.text}
                  </button>
                );
              })}
            </div>

            {result && <ItemFeedback result={result} />}
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// 3. FILL-BLANK WIDGET (Clickable word bank OR typing input)
// =============================================================================
interface FillBlankWidgetProps {
  exercise: FillBlankExercise;
  palette: ThemePalette;
  answers: Record<number, string>;
  evaluation: ExerciseEvaluation | null;
  onChange: (itemIdx: number, value: string) => void;
}

export function FillBlankWidget({
  exercise,
  palette,
  answers,
  evaluation,
  onChange,
}: FillBlankWidgetProps) {
  return (
    <div className="space-y-5">
      {exercise.items.map((item, idx) => {
        const value = answers[idx] ?? '';
        const result = evaluation?.itemResults[idx];

        return (
          <div
            key={idx}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
          >
            <div className="text-base sm:text-lg text-slate-900 leading-relaxed flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-500 mr-1 tabular-nums">
                {idx + 1}.
              </span>
              {item.before && <span>{item.before}</span>}
              <input
                type="text"
                value={value}
                disabled={Boolean(evaluation)}
                onChange={(e) => onChange(idx, e.target.value)}
                placeholder="..."
                aria-label={`Réponse pour la phrase ${idx + 1}`}
                className={`inline-block w-36 sm:w-44 px-3 py-1.5 text-base font-bold rounded-lg border-2 bg-white transition-colors ${
                  result
                    ? result.correct
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                      : 'border-rose-400 bg-rose-50 text-rose-900'
                    : 'border-slate-300 text-slate-950 focus:border-teal-600'
                }`}
              />
              {item.after && <span>{item.after}</span>}
            </div>

            {item.choices && item.choices.length > 0 && !evaluation && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-medium text-slate-500 mr-1">
                  Propositions :
                </span>
                {item.choices.map((choice) => {
                  const active = value === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => {
                        playTapSound();
                        onChange(idx, choice);
                      }}
                      className={`min-h-[38px] px-3.5 py-1.5 text-sm font-semibold rounded-lg border-2 transition-all ${
                        active
                          ? 'text-slate-950'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: palette.softBg,
                              borderColor: palette.primary,
                            }
                          : undefined
                      }
                      aria-label={`Phrase ${idx + 1}, choisir ${choice}`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
            )}

            {result && <ItemFeedback result={result} />}
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// 4. CLASSIFY WIDGET (Assign each item to its category column)
// =============================================================================
interface ClassifyWidgetProps {
  exercise: ClassifyExercise;
  palette: ThemePalette;
  answers: Record<number, number>;
  evaluation: ExerciseEvaluation | null;
  onAssign: (itemIdx: number, categoryIdx: number) => void;
}

export function ClassifyWidget({
  exercise,
  palette,
  answers,
  evaluation,
  onAssign,
}: ClassifyWidgetProps) {
  return (
    <div className="space-y-4">
      {exercise.items.map((item, idx) => {
        const chosen = answers[idx];
        const result = evaluation?.itemResults[idx];

        return (
          <div
            key={idx}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
          >
            <p className="text-sm sm:text-base font-semibold text-slate-950">
              <span className="text-slate-500 mr-2 tabular-nums">{idx + 1}.</span>
              {item.text}
            </p>

            <div className="flex flex-wrap gap-2">
              {exercise.categories.map((cat, catIdx) => {
                const isSelected = chosen === catIdx;
                const isRightCat = evaluation && catIdx === item.categoryIndex;
                const isWrongPick = evaluation && isSelected && catIdx !== item.categoryIndex;

                let cls =
                  'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
                let customStyle: React.CSSProperties | undefined;

                if (isRightCat) {
                  cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                } else if (isWrongPick) {
                  cls = 'bg-rose-50 border-rose-400 text-rose-900';
                } else if (isSelected) {
                  cls = 'font-bold text-slate-950';
                  customStyle = {
                    backgroundColor: palette.softBg,
                    borderColor: palette.primary,
                  };
                }

                return (
                  <button
                    key={catIdx}
                    type="button"
                    disabled={Boolean(evaluation)}
                    onClick={() => {
                      playTapSound();
                      onAssign(idx, catIdx);
                    }}
                    className={`min-h-[42px] px-4 py-2 text-sm rounded-xl border-2 transition-all ${cls}`}
                    style={customStyle}
                    aria-pressed={isSelected}
                    aria-label={`Élément ${idx + 1}, classer dans ${cat}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {result && <ItemFeedback result={result} />}
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// 5. MATCH WIDGET (Interactive pair association)
// =============================================================================
interface MatchWidgetProps {
  exercise: MatchExercise;
  palette: ThemePalette;
  answers: Record<number, number>;
  evaluation: ExerciseEvaluation | null;
  onMatch: (leftIdx: number, rightPairIdx: number) => void;
}

export function MatchWidget({
  exercise,
  palette,
  answers,
  evaluation,
  onMatch,
}: MatchWidgetProps) {
  const rightOrder = getDeterministicRightOrder(exercise.id, exercise.pairs.length);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-bold text-slate-500 px-1">
        <span>{exercise.leftTitle}</span>
        <span>{exercise.rightTitle} (choisis la correspondance)</span>
      </div>

      {exercise.pairs.map((pair, leftIdx) => {
        const chosenRight = answers[leftIdx];
        const result = evaluation?.itemResults[leftIdx];

        return (
          <div
            key={leftIdx}
            className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-5 text-sm sm:text-base font-bold text-slate-950">
                <span className="text-slate-500 mr-2 tabular-nums">{leftIdx + 1}.</span>
                {pair.left}
              </div>

              <div className="md:col-span-7 flex flex-wrap gap-2">
                {rightOrder.map((origPairIdx) => {
                  const rightText = exercise.pairs[origPairIdx].right;
                  const isSelected = chosenRight === origPairIdx;
                  const isCorrectTarget = evaluation && origPairIdx === leftIdx;
                  const isWrongPick = evaluation && isSelected && origPairIdx !== leftIdx;

                  let cls =
                    'bg-white border-slate-200 text-slate-700 hover:border-slate-400';
                  let customStyle: React.CSSProperties | undefined;

                  if (isCorrectTarget) {
                    cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isWrongPick) {
                    cls = 'bg-rose-50 border-rose-400 text-rose-900';
                  } else if (isSelected) {
                    cls = 'font-bold text-slate-950';
                    customStyle = {
                      backgroundColor: palette.softBg,
                      borderColor: palette.primary,
                    };
                  }

                  return (
                    <button
                      key={origPairIdx}
                      type="button"
                      disabled={Boolean(evaluation)}
                      onClick={() => {
                        playTapSound();
                        onMatch(leftIdx, origPairIdx);
                      }}
                      className={`min-h-[42px] px-3.5 py-2 text-left text-sm rounded-xl border-2 transition-all ${cls}`}
                      style={customStyle}
                      aria-pressed={isSelected}
                      aria-label={`Associer "${pair.left}" à "${rightText}"`}
                    >
                      {rightText}
                    </button>
                  );
                })}
              </div>
            </div>

            {result && <ItemFeedback result={result} />}
          </div>
        );
      })}
    </div>
  );
}

// =============================================================================
// Shared dual-coded feedback line (never color-only!)
// =============================================================================
function ItemFeedback({
  result,
}: {
  result: { correct: boolean; explanation: string; expectedLabel?: string };
}) {
  return (
    <div
      className={`flex items-start gap-2.5 text-sm rounded-lg p-3 ${
        result.correct
          ? 'bg-emerald-50/90 text-emerald-950 border border-emerald-200'
          : 'bg-rose-50/90 text-rose-950 border border-rose-200'
      }`}
    >
      {result.correct ? (
        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" aria-hidden="true" />
      ) : (
        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
      )}
      <p className="leading-snug">
        <strong className="font-bold">
          {result.correct ? 'Bravo ! ' : `Réponse attendue : ${result.expectedLabel ?? ''} — `}
        </strong>
        {result.explanation}
      </p>
    </div>
  );
}
