import { ArrowRight, BookOpen, HeartHandshake, Lightbulb } from 'lucide-react';
import { THEME_BY_ID } from '../data/themes';
import type { Chapter } from '../types/curriculum';
import { getExerciseQuestionCount } from '../utils/exerciseEngine';

interface LessonViewProps {
  chapter: Chapter;
  onStartExercises: () => void;
}

export function LessonView({ chapter, onStartExercises }: LessonViewProps) {
  const theme = THEME_BY_ID[chapter.themeId];
  const totalQuestions = chapter.exercises.reduce(
    (sum, ex) => sum + getExerciseQuestionCount(ex),
    0
  );

  return (
    <div key={`lesson-${chapter.id}`} className="space-y-8 animate-page-enter">
      {/* Introduction Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2.5 text-sm font-bold" style={{ color: theme.palette.text }}>
          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Je découvre la leçon</span>
        </div>
        <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
          {chapter.lesson.intro}
        </p>
      </section>

      {/* Rules Grid */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-950">Je retiens l’essentiel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapter.lesson.rules.map((rule, idx) => (
            <div
              key={rule.title}
              className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2"
            >
              <p className="text-xs font-bold tabular-nums" style={{ color: theme.palette.primary }}>
                Règle {idx + 1}
              </p>
              <h3 className="text-lg font-bold text-slate-950">{rule.title}</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{rule.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Illustrated Examples */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <h2 className="text-xl font-bold text-slate-950">Exemples commentés</h2>
        <div className="space-y-4">
          {chapter.lesson.examples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-xl p-4 sm:p-5 space-y-2"
              style={{
                backgroundColor: theme.palette.softBg,
                border: `1px solid ${theme.palette.softBorder}`,
              }}
            >
              <p className="text-base sm:text-lg font-semibold text-slate-950 leading-snug">
                « {ex.sentence} »
              </p>
              <p className="text-sm text-slate-700">
                <span className="font-bold" style={{ color: theme.palette.text }}>
                  À observer ({ex.highlight}) :
                </span>{' '}
                {ex.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CM1 Tip + Anti-Bullying Reflection */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
            <Lightbulb className="w-4 h-4 shrink-0 text-amber-600" aria-hidden="true" />
            <span>Astuce de CM1</span>
          </div>
          <p className="text-sm sm:text-base text-amber-950/90 leading-relaxed">
            {chapter.lesson.tip}
          </p>
        </div>

        <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-teal-900">
            <HeartHandshake className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>Le coin bienveillance</span>
          </div>
          <p className="text-sm sm:text-base text-teal-950/90 leading-relaxed">
            {chapter.lesson.civicNote}
          </p>
        </div>
      </section>

      {/* Primary CTA to launch the 5 exercises */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-950">Prêt pour les 5 exercices interactifs ?</h2>
          <p className="text-sm text-slate-600 tabular-nums">
            5 exercices variés · {totalQuestions} questions au total · Badge « {chapter.badge.name} »
            à débloquer
          </p>
        </div>

        <button
          type="button"
          onClick={onStartExercises}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-white rounded-xl transition-transform active:scale-[0.98] whitespace-nowrap shrink-0"
          style={{ backgroundColor: theme.palette.primary }}
        >
          <span>Commencer les 5 exercices</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
