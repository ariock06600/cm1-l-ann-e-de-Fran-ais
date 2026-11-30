import { Award } from 'lucide-react';
import { THEMES } from '../data/themes';
import type { ThemeId } from '../types/curriculum';

export type ActiveRoute =
  | { view: 'home' }
  | { view: 'theme'; themeId: ThemeId }
  | { view: 'chapter'; chapterId: number }
  | { view: 'badges' };

interface TopBarProps {
  route: ActiveRoute;
  activeThemeId?: ThemeId;
  unlockedBadgeCount: number;
  onNavigate: (next: ActiveRoute) => void;
}

export function TopBar({
  route,
  activeThemeId,
  unlockedBadgeCount,
  onNavigate,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate({ view: 'home' })}
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0"
          aria-label="Retour à l'accueil Mots & Respect CM1"
        >
          Mots &amp; Respect CM1
        </button>

        {/* Zone 2: 4 concise single-line theme links */}
        <nav
          aria-label="Grands thèmes de français CM1"
          className="hidden md:flex items-center gap-6"
        >
          {THEMES.map((theme) => {
            const isActive =
              (route.view === 'theme' && route.themeId === theme.id) ||
              (route.view === 'chapter' && activeThemeId === theme.id);
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onNavigate({ view: 'theme', themeId: theme.id })}
                className={`relative py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-slate-950' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {theme.title}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full"
                    style={{ backgroundColor: theme.palette.primary }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'badges' })}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
              route.view === 'badges'
                ? 'bg-teal-800 text-white'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mes Badges</span>
            <span className="tabular-nums opacity-85">({unlockedBadgeCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
