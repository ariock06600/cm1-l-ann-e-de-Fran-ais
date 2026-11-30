import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Gamepad2 } from 'lucide-react';
import { CHAPTER_BY_ID, THEME_BY_ID, getAdjacentChapters } from '../data/index';
import type { AnonymousProgress, ThemeId } from '../types/curriculum';
import type { ChapterResultSummary } from '../utils/exerciseEngine';
import { BadgeEmblem } from './BadgeEmblem';
import { ExerciseSession } from './ExerciseSession';
import { LessonView } from './LessonView';

interface ChapterPageProps {
  chapterId: number;
  progress: AnonymousProgress;
  onBackToTheme: (themeId: ThemeId) => void;
  onSelectChapter: (chapterId: number) => void;
  onChapterCompleted: (chapterId: number, result: ChapterResultSummary) => void;
  onGoToBadges: () => void;
}

export function ChapterPage({
  chapterId,
  progress,
  onBackToTheme,
  onSelectChapter,
  onChapterCompleted,
  onGoToBadges,
}: ChapterPageProps) {
  const chapter = CHAPTER_BY_ID[chapterId];
  const [mode, setMode] = useState<'lesson' | 'exercises'>('lesson');

  // Reset to lesson mode whenever opening a different chapter page
  useEffect(() => {
    setMode('lesson');
  }, [chapterId]);

  if (!chapter) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Chapitre introuvable</h1>
        <p className="text-slate-600">Ce numéro de chapitre n’existe pas dans le programme CM1.</p>
        <button
          type="button"
          onClick={() => onBackToTheme('grammaire')}
          className="px-5 py-2.5 text-sm font-bold text-white bg-teal-700 rounded-xl"
        >
          Retour aux chapitres
        </button>
      </main>
    );
  }

  const theme = THEME_BY_ID[chapter.themeId];
  const cp = progress.chapters[chapter.id];
  const { prev, next } = getAdjacentChapters(chapter.id);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <button
          type="button"
          onClick={() => onBackToTheme(chapter.themeId)}
          className="inline-flex items-center gap-1.5 font-semibold hover:text-slate-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{theme.title}</span>
        </button>
        <span aria-hidden="true" className="text-slate-400">
          /
        </span>
        <span className="text-slate-500">{chapter.subsection}</span>
        <span aria-hidden="true" className="text-slate-400">
          /
        </span>
        <span className="font-semibold text-slate-900 tabular-nums">Chapitre {chapter.id}</span>
      </nav>

      {/* Dedicated Chapter Header */}
      <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-sm font-bold tabular-nums" style={{ color: theme.palette.text }}>
            {theme.title} · {chapter.subsection} · Chapitre {chapter.id}
          </p>
          <h1
            className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {chapter.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">{chapter.summary}</p>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-start md:self-center">
          <BadgeEmblem
            icon={chapter.badge.icon}
            themeId={chapter.themeId}
            unlocked={Boolean(cp?.unlockedBadge)}
            size="md"
            stars={cp?.stars ?? 0}
          />
          <div className="text-left space-y-0.5 max-w-[170px]">
            <p className="text-xs font-medium text-slate-500">
              {cp?.unlockedBadge ? 'Badge débloqué' : 'Badge à gagner'}
            </p>
            <p className="text-sm font-bold text-slate-900 leading-snug">{chapter.badge.name}</p>
          </div>
        </div>
      </header>

      {/* Dedicated Page Mode Switcher: Lesson vs 5 Interactive Exercises */}
      <div
        role="tablist"
        aria-label="Étapes du chapitre"
        className="inline-flex p-1.5 bg-slate-200/70 rounded-xl gap-1.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'lesson'}
          onClick={() => setMode('lesson')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${
            mode === 'lesson'
              ? 'bg-white text-slate-950 shadow-sm'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>1. La leçon</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'exercises'}
          onClick={() => setMode('exercises')}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-lg transition-all whitespace-nowrap ${
            mode === 'exercises'
              ? 'bg-white text-slate-950 shadow-sm'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <Gamepad2 className="w-4 h-4" aria-hidden="true" />
          <span>2. Les 5 exercices</span>
        </button>
      </div>

      {/* Main Chapter Content — keep ExerciseSession mounted so rereading the lesson never resets answers */}
      <div className={mode === 'lesson' ? 'block' : 'hidden'}>
        <LessonView
          key={`lesson-${chapter.id}`}
          chapter={chapter}
          onStartExercises={() => {
            setMode('exercises');
            window.scrollTo(0, 0);
          }}
        />
      </div>
      <div className={mode === 'exercises' ? 'block' : 'hidden'}>
        <ExerciseSession
          key={`exercises-${chapter.id}`}
          chapter={chapter}
          onChapterCompleted={(result) => onChapterCompleted(chapter.id, result)}
          onBackToLesson={() => {
            setMode('lesson');
            window.scrollTo(0, 0);
          }}
          onGoToBadges={onGoToBadges}
          onGoToNextChapter={
            next ? () => onSelectChapter(next.id) : undefined
          }
          nextChapterTitle={next?.title}
        />
      </div>

      {/* Previous / Next Chapter Navigation */}
      <nav
        aria-label="Navigation entre chapitres"
        className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
      >
        {prev ? (
          <button
            type="button"
            onClick={() => onSelectChapter(prev.id)}
            className="inline-flex items-center gap-2 px-4 py-3 text-left bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500 tabular-nums">Chapitre {prev.id}</p>
              <p className="text-sm font-bold text-slate-900 truncate max-w-[260px]">
                {prev.title}
              </p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {next && (
          <button
            type="button"
            onClick={() => onSelectChapter(next.id)}
            className="inline-flex items-center justify-end gap-2 px-4 py-3 text-right bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors"
          >
            <div className="min-w-0">
              <p className="text-xs text-slate-500 tabular-nums">Chapitre {next.id}</p>
              <p className="text-sm font-bold text-slate-900 truncate max-w-[260px]">
                {next.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
          </button>
        )}
      </nav>
    </main>
  );
}
