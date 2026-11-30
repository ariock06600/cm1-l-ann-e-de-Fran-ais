export type ThemeId = 'grammaire' | 'conjugaison' | 'orthographe' | 'lexique';

export type BadgeIconKey =
  | 'shield'
  | 'heart'
  | 'star'
  | 'compass'
  | 'feather'
  | 'book'
  | 'sun'
  | 'sparkles'
  | 'users'
  | 'award'
  | 'message'
  | 'tree';

export interface ThemePalette {
  primary: string;
  primaryHover: string;
  softBg: string;
  softBorder: string;
  text: string;
  ring: string;
  barBg: string;
  badgeFill: string;
}

export interface ThemeMeta {
  id: ThemeId;
  title: string;
  tagline: string;
  description: string;
  chapterRange: string;
  imageUrl: string;
  palette: ThemePalette;
  subsections: string[];
  masterBadgeName: string;
  masterBadgeMotto: string;
}

export interface ChoiceItem {
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChoiceExercise {
  id: string;
  type: 'choice';
  title: string;
  instruction: string;
  items: ChoiceItem[];
}

export interface WordClickItem {
  sentence: string;
  /** Exact target words as they appear in the sentence (case-insensitive matching) */
  targetWords: string[];
  explanation: string;
}

export interface WordClickExercise {
  id: string;
  type: 'word-click';
  title: string;
  instruction: string;
  items: WordClickItem[];
}

export interface FillBlankItem {
  before: string;
  after: string;
  answer: string;
  acceptedAnswers?: string[];
  /** Optional quick-choice word bank for playful clickable filling */
  choices?: string[];
  hint?: string;
  explanation: string;
}

export interface FillBlankExercise {
  id: string;
  type: 'fill-blank';
  title: string;
  instruction: string;
  items: FillBlankItem[];
}

export interface ClassifyItem {
  text: string;
  categoryIndex: number;
  explanation: string;
}

export interface ClassifyExercise {
  id: string;
  type: 'classify';
  title: string;
  instruction: string;
  categories: string[];
  items: ClassifyItem[];
}

export interface MatchPair {
  left: string;
  right: string;
  explanation?: string;
}

export interface MatchExercise {
  id: string;
  type: 'match';
  title: string;
  instruction: string;
  leftTitle: string;
  rightTitle: string;
  pairs: MatchPair[];
}

export type Exercise =
  | ChoiceExercise
  | WordClickExercise
  | FillBlankExercise
  | ClassifyExercise
  | MatchExercise;

export interface LessonRule {
  title: string;
  content: string;
}

export interface LessonExample {
  sentence: string;
  highlight: string;
  note: string;
}

export interface LessonContent {
  intro: string;
  rules: LessonRule[];
  examples: LessonExample[];
  tip: string;
  civicNote: string;
}

export interface ChapterBadge {
  id: string;
  name: string;
  motto: string;
  icon: BadgeIconKey;
}

export interface Chapter {
  id: number;
  themeId: ThemeId;
  subsection: string;
  title: string;
  pageRef: number;
  summary: string;
  badge: ChapterBadge;
  lesson: LessonContent;
  exercises: [Exercise, Exercise, Exercise, Exercise, Exercise];
}

export interface ChapterProgress {
  completed: boolean;
  bestScore: number;
  totalQuestions: number;
  stars: 0 | 1 | 2 | 3;
  unlockedBadge: boolean;
  completedAt: number;
}

export interface AnonymousProgress {
  chapters: Record<number, ChapterProgress>;
}

export interface MilestoneBadge {
  id: string;
  name: string;
  description: string;
  icon: BadgeIconKey;
  themeId?: ThemeId;
  unlocked: boolean;
  current: number;
  target: number;
}
