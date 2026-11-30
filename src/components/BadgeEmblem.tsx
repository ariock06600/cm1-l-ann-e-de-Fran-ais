import {
  Award,
  BookOpen,
  Compass,
  Feather,
  Heart,
  Lock,
  MessageCircle,
  Shield,
  Sparkles,
  Star,
  Sun,
  TreePine,
  Users,
} from 'lucide-react';
import type { BadgeIconKey, ThemeId } from '../types/curriculum';
import { THEME_BY_ID } from '../data/themes';

interface BadgeEmblemProps {
  icon: BadgeIconKey;
  themeId?: ThemeId;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
  stars?: 0 | 1 | 2 | 3;
}

function renderIcon(icon: BadgeIconKey, className: string) {
  switch (icon) {
    case 'shield':
      return <Shield className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'feather':
      return <Feather className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'message':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'tree':
      return <TreePine className={className} aria-hidden="true" />;
  }
}

export function BadgeEmblem({
  icon,
  themeId,
  unlocked,
  size = 'md',
  stars,
}: BadgeEmblemProps) {
  const accent = themeId ? THEME_BY_ID[themeId].palette.badgeFill : '#0F766E';
  const softBg = themeId ? THEME_BY_ID[themeId].palette.softBg : '#F0FDFA';

  const dimensions =
    size === 'lg'
      ? { box: 'w-24 h-24', icon: 'w-10 h-10', star: 'w-4 h-4' }
      : size === 'sm'
      ? { box: 'w-11 h-11', icon: 'w-5 h-5', star: 'w-3 h-3' }
      : { box: 'w-16 h-16', icon: 'w-7 h-7', star: 'w-3.5 h-3.5' };

  return (
    <div className="inline-flex flex-col items-center gap-1.5 shrink-0">
      <div
        className={`relative flex items-center justify-center rounded-2xl transition-transform duration-200 ${dimensions.box}`}
        style={{
          backgroundColor: unlocked ? softBg : '#F1F5F9',
          border: unlocked ? `2px solid ${accent}` : '2px dashed #CBD5E1',
          color: unlocked ? accent : '#94A3B8',
        }}
      >
        <svg
          viewBox="0 0 64 64"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M32 6 L54 15 V31 C54 45 44 54 32 59 C20 54 10 45 10 31 V15 Z"
            fill={unlocked ? accent : '#E2E8F0'}
            fillOpacity={unlocked ? 0.14 : 0.45}
          />
        </svg>
        <div className="relative z-10">
          {unlocked ? (
            renderIcon(icon, dimensions.icon)
          ) : (
            <Lock className={dimensions.icon} aria-hidden="true" />
          )}
        </div>
      </div>

      {typeof stars === 'number' && (
        <div className="flex items-center gap-0.5" aria-label={`${stars} étoiles sur 3`}>
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`${dimensions.star} ${
                n <= stars
                  ? 'text-amber-500 fill-amber-400'
                  : 'text-slate-300 fill-slate-100'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
      )}
    </div>
  );
}
