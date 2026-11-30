import { useState } from 'react';
import { ArrowLeft, ShieldCheck, Star, Trash2 } from 'lucide-react';
import { ALL_CHAPTERS, THEMES, THEME_BY_ID } from '../data/index';
import type { AnonymousProgress, ThemeId } from '../types/curriculum';
import { computeMilestoneBadges } from '../utils/exerciseEngine';
import { BadgeEmblem } from './BadgeEmblem';

interface BadgesPageProps {
  progress: AnonymousProgress;
  onBackHome: () => void;
  onSelectChapter: (chapterId: number) => void;
  onResetProgress: () => void;
}

export function BadgesPage({
  progress,
  onBackHome,
  onSelectChapter,
  onResetProgress,
}: BadgesPageProps) {
  const [filterTheme, setFilterTheme] = useState<'all' | 'unlocked' | ThemeId>('all');
  const [confirmingReset, setConfirmingReset] = useState(false);

  const milestones = computeMilestoneBadges(ALL_CHAPTERS, progress);
  const unlockedChapterCount = Object.values(progress.chapters).filter(
    (c) => c.unlockedBadge
  ).length;
  const unlockedMilestoneCount = milestones.filter((m) => m.unlocked).length;
  const totalStars = Object.values(progress.chapters).reduce((sum, c) => sum + c.stars, 0);

  const visibleChapters =
    filterTheme === 'all'
      ? ALL_CHAPTERS
      : filterTheme === 'unlocked'
      ? ALL_CHAPTERS.filter((c) => Boolean(progress.chapters[c.id]?.unlockedBadge))
      : ALL_CHAPTERS.filter((c) => c.themeId === filterTheme);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <nav aria-label="Fil d'Ariane">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Retour à l’accueil</span>
        </button>
      </nav>

      {/* Header + Anonymous Reassurance */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-bold text-teal-800 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Salle des trophées · 100 % anonyme sur cet appareil</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Mes badges et récompenses
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Réussis les 5 exercices de chaque chapitre pour débloquer son badge unique et collectionne
            les grands trophées de maîtrise. Aucun nom ni compte n’est jamais demandé.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 shrink-0">
          <div className="text-center px-2">
            <p className="text-xs text-slate-500">Badges</p>
            <p className="font-display text-2xl font-extrabold text-teal-700 tabular-nums">
              {unlockedChapterCount + unlockedMilestoneCount}
            </p>
          </div>
          <div className="text-center px-2 border-x border-slate-200">
            <p className="text-xs text-slate-500">Chapitres</p>
            <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
              {unlockedChapterCount}/68
            </p>
          </div>
          <div className="text-center px-2">
            <p className="text-xs text-slate-500">Étoiles</p>
            <p className="font-display text-2xl font-extrabold text-amber-600 tabular-nums inline-flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              {totalStars}
            </p>
          </div>
        </div>
      </section>

      {/* Milestone & Theme Mastery Badges */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
            Grands trophées et étapes clés
          </h2>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {unlockedMilestoneCount} / {milestones.length} débloqués
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m) => {
            const pct = m.target > 0 ? Math.round((m.current / m.target) * 100) : 0;
            return (
              <div
                key={m.id}
                className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                  m.unlocked ? 'border-teal-300' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <BadgeEmblem
                    icon={m.icon}
                    themeId={m.themeId}
                    unlocked={m.unlocked}
                    size="sm"
                  />
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-sm font-bold text-slate-950 leading-snug">{m.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`font-semibold ${
                        m.unlocked ? 'text-emerald-700' : 'text-slate-500'
                      }`}
                    >
                      {m.unlocked ? 'Débloqué' : 'En cours'}
                    </span>
                    <span className="text-slate-500 tabular-nums">
                      {m.current} / {m.target}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: m.themeId
                          ? THEME_BY_ID[m.themeId].palette.primary
                          : '#0D9488',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Chapter Badges Collection */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              Badges des 68 chapitres
            </h2>
            <p className="text-sm text-slate-600">
              Clique sur un badge pour ouvrir directement le chapitre correspondant.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filtrer les badges par thème">
            <button
              type="button"
              role="tab"
              aria-selected={filterTheme === 'all'}
              onClick={() => setFilterTheme('all')}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap ${
                filterTheme === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Tous (68)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filterTheme === 'unlocked'}
              onClick={() => setFilterTheme('unlocked')}
              className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap tabular-nums ${
                filterTheme === 'unlocked'
                  ? 'bg-teal-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Débloqués ({unlockedChapterCount})
            </button>
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filterTheme === t.id}
                onClick={() => setFilterTheme(t.id)}
                className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-colors whitespace-nowrap ${
                  filterTheme === t.id
                    ? 'text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
                style={
                  filterTheme === t.id ? { backgroundColor: t.palette.primary } : undefined
                }
              >
                {t.title}
              </button>
            ))}
          </div>
        </div>

        {visibleChapters.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
            <p className="text-base font-bold text-slate-900">Aucun badge de chapitre débloqué pour l’instant</p>
            <p className="text-sm text-slate-600">
              Choisis un chapitre et réussis ses 5 exercices (au moins 60 % de bonnes réponses) pour débloquer ton premier badge.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleChapters.map((ch) => {
            const cp = progress.chapters[ch.id];
            const unlocked = Boolean(cp?.unlockedBadge);
            const theme = THEME_BY_ID[ch.themeId];

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter(ch.id)}
                className="text-left bg-white border-2 rounded-2xl p-4 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                style={{
                  borderColor: unlocked ? theme.palette.primary : '#E2E8F0',
                  backgroundColor: unlocked ? theme.palette.softBg : '#FFFFFF',
                }}
                aria-label={`Badge chapitre ${ch.id} : ${ch.badge.name} (${
                  unlocked ? 'débloqué' : 'à débloquer'
                })`}
              >
                <BadgeEmblem
                  icon={ch.badge.icon}
                  themeId={ch.themeId}
                  unlocked={unlocked}
                  size="sm"
                  stars={cp?.stars ?? 0}
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs font-semibold tabular-nums" style={{ color: theme.palette.text }}>
                    {theme.title} · Chapitre {ch.id}{unlocked ? ' · Débloqué' : ''}
                  </p>
                  <p className="text-sm font-bold text-slate-950 truncate">{ch.badge.name}</p>
                  <p className="text-xs text-slate-500 truncate">{ch.title}</p>
                </div>
              </button>
            );
          })}
        </div>
        )}
      </section>

      {/* Anonymous Shared-Device Reset Section (No window.confirm!) */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-slate-950">
            Ordinateur ou tablette partagée en classe ?
          </h2>
          <p className="text-sm text-slate-600">
            Ta progression est stockée uniquement dans ce navigateur, de manière totalement anonyme.
            Tu peux la remettre à zéro à tout moment pour l’élève suivant.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {confirmingReset ? (
            <>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-4 py-2 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors whitespace-nowrap"
              >
                Confirmer la remise à zéro
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Effacer la progression locale</span>
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
