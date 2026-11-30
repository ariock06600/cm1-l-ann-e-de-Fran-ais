import { useEffect, useState } from 'react';
import { ALL_CHAPTERS, CHAPTER_BY_ID } from './data/index';
import type { AnonymousProgress, ThemeId } from './types/curriculum';
import {
  type ChapterResultSummary,
  computeMilestoneBadges,
} from './utils/exerciseEngine';
import {
  clearAnonymousProgress,
  loadAnonymousProgress,
  mergeChapterResult,
  saveAnonymousProgress,
} from './utils/storage';
import { BadgesPage } from './components/BadgesPage';
import { ChapterPage } from './components/ChapterPage';
import { LandingPage } from './components/LandingPage';
import { ThemeChaptersPage } from './components/ThemeChaptersPage';
import { type ActiveRoute, TopBar } from './components/TopBar';

const VALID_THEMES: ThemeId[] = ['grammaire', 'conjugaison', 'orthographe', 'lexique'];

function parseHashRoute(hash: string): ActiveRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { view: 'home' };

  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'theme' && VALID_THEMES.includes(parts[1] as ThemeId)) {
    return { view: 'theme', themeId: parts[1] as ThemeId };
  }
  if (parts[0] === 'chapitre') {
    const id = Number(parts[1]);
    if (Number.isInteger(id) && CHAPTER_BY_ID[id]) {
      return { view: 'chapter', chapterId: id };
    }
  }
  if (parts[0] === 'badges') {
    return { view: 'badges' };
  }
  return { view: 'home' };
}

function serializeRoute(route: ActiveRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'theme':
      return `#/theme/${route.themeId}`;
    case 'chapter':
      return `#/chapitre/${route.chapterId}`;
    case 'badges':
      return '#/badges';
  }
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { view: 'home' }
  );
  const [progress, setProgress] = useState<AnonymousProgress>(() => loadAnonymousProgress());

  // Sync URL hash for dedicated lesson pages and natural Back/Forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: ActiveRoute) => {
    const nextHash = serializeRoute(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(next);
    }
    window.scrollTo(0, 0);
  };

  const handleChapterCompleted = (chapterId: number, result: ChapterResultSummary) => {
    setProgress((prev) => {
      const updated = mergeChapterResult(prev, chapterId, result);
      saveAnonymousProgress(updated);
      return updated;
    });
  };

  const handleResetProgress = () => {
    const cleared = clearAnonymousProgress();
    setProgress(cleared);
  };

  const milestones = computeMilestoneBadges(ALL_CHAPTERS, progress);
  const unlockedChapterBadges = Object.values(progress.chapters).filter(
    (c) => c.unlockedBadge
  ).length;
  const unlockedMilestoneBadges = milestones.filter((m) => m.unlocked).length;
  const totalBadgesUnlocked = unlockedChapterBadges + unlockedMilestoneBadges;
  const totalStarsEarned = Object.values(progress.chapters).reduce(
    (sum, c) => sum + c.stars,
    0
  );

  const activeThemeId =
    route.view === 'theme'
      ? route.themeId
      : route.view === 'chapter'
      ? CHAPTER_BY_ID[route.chapterId]?.themeId
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <TopBar
        route={route}
        activeThemeId={activeThemeId}
        unlockedBadgeCount={totalBadgesUnlocked}
        onNavigate={navigate}
      />

      <div className="flex-1">
        <div key={serializeRoute(route)} className="animate-page-enter">
          {route.view === 'home' && (
              <LandingPage
                progress={progress}
                totalBadgesUnlocked={totalBadgesUnlocked}
                totalStarsEarned={totalStarsEarned}
                onSelectTheme={(themeId) => navigate({ view: 'theme', themeId })}
                onNavigate={navigate}
              />
            )}

            {route.view === 'theme' && (
              <ThemeChaptersPage
                themeId={route.themeId}
                progress={progress}
                onBackHome={() => navigate({ view: 'home' })}
                onSelectChapter={(chapterId) => navigate({ view: 'chapter', chapterId })}
              />
            )}

            {route.view === 'chapter' && (
              <ChapterPage
                chapterId={route.chapterId}
                progress={progress}
                onBackToTheme={(themeId) => navigate({ view: 'theme', themeId })}
                onSelectChapter={(chapterId) => navigate({ view: 'chapter', chapterId })}
                onChapterCompleted={handleChapterCompleted}
                onGoToBadges={() => navigate({ view: 'badges' })}
              />
            )}

            {route.view === 'badges' && (
              <BadgesPage
                progress={progress}
                onBackHome={() => navigate({ view: 'home' })}
                onSelectChapter={(chapterId) => navigate({ view: 'chapter', chapterId })}
                onResetProgress={handleResetProgress}
              />
            )}
        </div>
      </div>

      <footer className="mt-16 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            Mots &amp; Respect CM1 · Programme complet de français &amp; prévention du harcèlement
            scolaire
          </p>
          <p>100 % anonyme · Numéro national d’écoute gratuit : 3018</p>
        </div>
      </footer>
    </div>
  );
}
