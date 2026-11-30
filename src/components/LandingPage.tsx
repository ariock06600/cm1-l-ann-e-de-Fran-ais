import { ArrowRight, BookOpen, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { ALL_CHAPTERS, HERO_IMAGE_URL, THEMES } from '../data/index';
import type { AnonymousProgress, ThemeId } from '../types/curriculum';
import { computeThemeStats } from '../utils/exerciseEngine';
import type { ActiveRoute } from './TopBar';

interface LandingPageProps {
  progress: AnonymousProgress;
  totalBadgesUnlocked: number;
  totalStarsEarned: number;
  onSelectTheme: (themeId: ThemeId) => void;
  onNavigate: (next: ActiveRoute) => void;
}

export function LandingPage({
  progress,
  totalBadgesUnlocked,
  totalStarsEarned,
  onSelectTheme,
  onNavigate,
}: LandingPageProps) {
  const completedTotal = Object.values(progress.chapters).filter((c) => c.completed).length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5 animate-page-enter">
          <p className="text-sm font-semibold text-teal-800">
            Programme de français CM1 · 68 chapitres · 100 % anonyme
          </p>

          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Maîtrise le français tout en disant non au harcèlement scolaire
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
            Choisis un grand thème, découvre la leçon sur sa page dédiée et relève 5 exercices
            interactifs par chapitre pour débloquer tes badges — sans jamais créer de compte ni
            donner ton prénom.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#choisir-theme"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Choisir un grand thème</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'badges' })}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-950 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <span>Voir mes badges</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 animate-page-enter">
          <div className="relative h-full min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-teal-50">
            <img
              src={HERO_IMAGE_URL}
              alt="Des élèves de CM1 dans une cour d'école ensoleillée qui accueillent gentiment un camarade sur un banc"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Anonymous Progress & Guarantees Strip */}
      <section
        aria-label="Repères du parcours anonyme"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6"
      >
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">Chapitres réussis</p>
          <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {completedTotal} <span className="text-base font-medium text-slate-400">/ 68</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">Badges débloqués</p>
          <p className="font-display text-2xl font-bold text-teal-700 tabular-nums">
            {totalBadgesUnlocked} <span className="text-base font-medium text-slate-400">/ 76</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">Étoiles récoltées</p>
          <p className="font-display text-2xl font-bold text-amber-600 tabular-nums">
            {totalStarsEarned} <span className="text-base font-medium text-slate-400">/ 204</span>
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">Confidentialité</p>
          <p className="font-display text-lg font-bold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
            <span>100 % anonyme</span>
          </p>
        </div>
      </section>

      {/* 4 Grand Themes Grid */}
      <section id="choisir-theme" className="space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Choisis ton grand thème de français
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Quatre univers fidèles au programme de CM1, avec des exercices ludiques autour du
              respect et de l’entraide.
            </p>
          </div>
          <p className="text-sm text-slate-500 tabular-nums">
            4 thèmes · 68 leçons · 340 exercices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {THEMES.map((theme) => {
            const stats = computeThemeStats(theme.id, ALL_CHAPTERS, progress);
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme.id)}
                className="group text-left bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md active:scale-[0.99] focus-visible:ring-2"
                aria-label={`Ouvrir le thème ${theme.title} (${stats.totalChapters} chapitres)`}
              >
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={theme.imageUrl}
                    alt={`Illustration du thème ${theme.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-5 right-5 flex items-baseline justify-between gap-2 text-white">
                    <span className="font-display text-2xl font-extrabold tracking-tight">
                      {theme.title}
                    </span>
                    <span className="text-xs font-semibold opacity-95 whitespace-nowrap">
                      {theme.chapterRange}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2">
                    <p
                      className="text-xs font-bold tracking-normal"
                      style={{ color: theme.palette.text }}
                    >
                      {theme.tagline}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">{theme.description}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      {stats.totalChapters} chapitres · {stats.totalChapters * 5} exercices
                      interactifs · {theme.subsections.length} parties
                    </p>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                      <span className="tabular-nums">
                        Progression : {stats.completedChapters} / {stats.totalChapters} chapitres
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-amber-700 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                        {stats.earnedStars} / {stats.maxStars}
                      </span>
                    </div>

                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${stats.percentage}%`,
                          backgroundColor: theme.palette.barBg,
                        }}
                      />
                    </div>

                    <div
                      className="inline-flex items-center gap-1.5 text-sm font-bold pt-1"
                      style={{ color: theme.palette.primary }}
                    >
                      <span>Choisir un chapitre</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How it works + Civic & Anonymity Note */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
          <h2 className="text-xl font-bold text-slate-950">Comment fonctionne chaque chapitre ?</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <li className="space-y-1.5">
              <p className="text-xs font-bold text-teal-700">01. La leçon illustrée</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Chaque chapitre possède sa propre page de leçon claire, avec des règles simples, des
                astuces CM1 et un point bienveillance.
              </p>
            </li>
            <li className="space-y-1.5">
              <p className="text-xs font-bold text-teal-700">02. Les 5 exercices variés</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Clic-mots, phrases à compléter, tris en colonnes, associations et quiz : chaque
                exercice contient plusieurs questions sur le sujet du chapitre.
              </p>
            </li>
            <li className="space-y-1.5">
              <p className="text-xs font-bold text-teal-700">03. Étoiles et badges</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Réussis la série pour gagner jusqu’à 3 étoiles et débloquer le badge unique du
                chapitre, enregistré localement en tout anonymat.
              </p>
            </li>
          </ol>
        </div>

        <div className="lg:col-span-5 bg-teal-50/70 border border-teal-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-teal-900">
              <Sparkles className="w-4 h-4 text-teal-700" aria-hidden="true" />
              <span>Ensemble contre le harcèlement scolaire</span>
            </div>
            <p className="text-sm text-teal-950/85 leading-relaxed">
              Si toi ou un camarade subissez des moqueries répétées, des menaces ou du
              cyberharcèlement, n’en restez pas là : parlez-en tout de suite à un adulte de
              confiance (parents, enseignant, directeur, infirmière) ou appelez gratuitement le{' '}
              <strong className="font-bold text-teal-950">3018</strong>.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-900/80 pt-3 border-t border-teal-200/80">
            <BookOpen className="w-4 h-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>Aucune identification possible · Aucun compte · Aucun suivi personnel</span>
          </div>
        </div>
      </section>
    </main>
  );
}
