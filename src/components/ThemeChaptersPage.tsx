import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { ALL_CHAPTERS, THEME_BY_ID, getChaptersByTheme } from '../data/index';
import type { AnonymousProgress, ThemeId } from '../types/curriculum';
import { computeThemeStats } from '../utils/exerciseEngine';
import { BadgeEmblem } from './BadgeEmblem';

interface ThemeChaptersPageProps {
  themeId: ThemeId;
  progress: AnonymousProgress;
  onBackHome: () => void;
  onSelectChapter: (chapterId: number) => void;
}

export function ThemeChaptersPage({
  themeId,
  progress,
  onBackHome,
  onSelectChapter,
}: ThemeChaptersPageProps) {
  const theme = THEME_BY_ID[themeId];
  const chapters = getChaptersByTheme(themeId);
  const stats = computeThemeStats(themeId, ALL_CHAPTERS, progress);
  const [selectedSubsection, setSelectedSubsection] = useState<string>('all');

  const visibleSubsections =
    selectedSubsection === 'all'
      ? theme.subsections
      : theme.subsections.filter((s) => s === selectedSubsection);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Back breadcrumb */}
      <nav aria-label="Fil d'Ariane">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Tous les grands thèmes</span>
        </button>
      </nav>

      {/* Theme Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white border border-slate-200 rounded-2xl overflow-hidden animate-page-enter">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-sm font-bold" style={{ color: theme.palette.text }}>
              {theme.chapterRange} · {stats.totalChapters} leçons · {stats.totalChapters * 5}{' '}
              exercices
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              {theme.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
              {theme.description}
            </p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-slate-700 tabular-nums">
                {stats.completedChapters} / {stats.totalChapters} chapitres complétés (
                {stats.percentage} %)
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>
                  {stats.earnedStars} / {stats.maxStars} étoiles
                </span>
              </span>
            </div>
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${stats.percentage}%`,
                  backgroundColor: theme.palette.barBg,
                }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[200px] lg:min-h-full bg-slate-100">
          <img
            src={theme.imageUrl}
            alt={`Illustration du thème ${theme.title}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Interactive Subsection Filter Bar */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrer par partie">
        <button
          type="button"
          role="tab"
          aria-selected={selectedSubsection === 'all'}
          onClick={() => setSelectedSubsection('all')}
          className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
            selectedSubsection === 'all'
              ? 'text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
          style={
            selectedSubsection === 'all'
              ? { backgroundColor: theme.palette.primary }
              : undefined
          }
        >
          Toutes les parties ({chapters.length})
        </button>

        {theme.subsections.map((sub) => {
          const count = chapters.filter((c) => c.subsection === sub).length;
          const active = selectedSubsection === sub;
          return (
            <button
              key={sub}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSubsection(sub)}
              className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
                active
                  ? 'text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
              style={active ? { backgroundColor: theme.palette.primary } : undefined}
            >
              {sub} ({count})
            </button>
          );
        })}
      </div>

      {/* Chapters Grouped by Exact Textbook Subsections */}
      <div className="space-y-10">
        {visibleSubsections.map((sub) => {
          const subChapters = chapters.filter((c) => c.subsection === sub);
          return (
            <section key={sub} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-slate-200 pb-2.5">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{sub}</h2>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {subChapters.length} {subChapters.length > 1 ? 'chapitres' : 'chapitre'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subChapters.map((chapter) => {
                  const cp = progress.chapters[chapter.id];
                  const completed = Boolean(cp?.completed);
                  const stars = cp?.stars ?? 0;

                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => onSelectChapter(chapter.id)}
                      className="group text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 flex items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-[0.99]"
                      aria-label={`Ouvrir le chapitre ${chapter.id} : ${chapter.title}`}
                    >
                      {/* Textbook-style numbered circle */}
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center font-display text-base font-extrabold shrink-0 tabular-nums"
                        style={{
                          backgroundColor: completed
                            ? theme.palette.primary
                            : theme.palette.softBg,
                          color: completed ? '#FFFFFF' : theme.palette.text,
                          border: `1.5px solid ${
                            completed ? theme.palette.primary : theme.palette.softBorder
                          }`,
                        }}
                      >
                        {chapter.id}
                      </div>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold text-slate-950 leading-snug group-hover:text-teal-800 transition-colors">
                            {chapter.title}
                          </h3>
                          {completed && (
                            <CheckCircle2
                              className="w-5 h-5 shrink-0 text-emerald-600"
                              aria-label="Chapitre complété"
                            />
                          )}
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {chapter.summary}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                          <span className="text-slate-500">
                            1 leçon · 5 exercices · Badge « {chapter.badge.name} »
                          </span>
                          <span
                            className="inline-flex items-center gap-1 font-bold whitespace-nowrap"
                            style={{ color: theme.palette.primary }}
                          >
                            <span>{completed ? 'Revoir' : 'Ouvrir'}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>

                      {completed && (
                        <div className="hidden sm:block shrink-0">
                          <BadgeEmblem
                            icon={chapter.badge.icon}
                            themeId={chapter.themeId}
                            unlocked={true}
                            size="sm"
                            stars={stars}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
