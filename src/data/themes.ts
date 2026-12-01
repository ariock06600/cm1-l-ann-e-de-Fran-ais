import type { ThemeId, ThemeMeta } from '../types/curriculum';
import heroBienveillanceImg from '../assets/images/hero_bienveillance_ecole_1796047264798.jpg';
import themeGrammaireImg from '../assets/images/theme_grammaire_1796047264828.jpg';
import themeConjugaisonImg from '../assets/images/theme_conjugaison_1796047265168.jpg';
import themeOrthographeImg from '../assets/images/theme_orthographe_1796047266332.jpg';
import themeLexiqueImg from '../assets/images/theme_lexique_1796047268788.jpg';

export const HERO_IMAGE_URL = heroBienveillanceImg;

export const THEMES: ThemeMeta[] = [
  {
    id: 'grammaire',
    title: 'Grammaire',
    tagline: 'Construire des phrases justes et respectueuses',
    description:
      'Découvre les types de phrases, le verbe, le groupe nominal, les fonctions et les mots invariables à travers des situations de vie de classe.',
    chapterRange: 'Chapitres 1 à 16',
    imageUrl: themeGrammaireImg,
    palette: {
      primary: '#65A30D',
      primaryHover: '#4D7C0F',
      softBg: '#F7FEE7',
      softBorder: '#D9F99D',
      text: '#365314',
      ring: '#65A30D',
      barBg: '#65A30D',
      badgeFill: '#65A30D',
    },
    subsections: [
      'La phrase',
      'Le verbe',
      'Le groupe nominal',
      'Les fonctions',
      'Les mots invariables',
    ],
    masterBadgeName: 'Maître de la Grammaire',
    masterBadgeMotto: 'Mes phrases bâtissent des ponts entre camarades.',
  },
  {
    id: 'conjugaison',
    title: 'Conjugaison',
    tagline: 'Agir au présent, au futur et au passé avec courage',
    description:
      'Maîtrise les groupes verbaux, le présent, le futur, l’imparfait et le passé composé en conjuguant des actions d’entraide et de solidarité.',
    chapterRange: 'Chapitres 17 à 33',
    imageUrl: themeConjugaisonImg,
    palette: {
      primary: '#0D9488',
      primaryHover: '#0F766E',
      softBg: '#F0FDFA',
      softBorder: '#99F6E4',
      text: '#115E59',
      ring: '#0D9488',
      barBg: '#0D9488',
      badgeFill: '#0D9488',
    },
    subsections: [
      'Le verbe',
      'Le présent',
      'Le futur',
      'L’imparfait',
      'Les temps simples et composés',
    ],
    masterBadgeName: 'Capitaine de la Conjugaison',
    masterBadgeMotto: 'À tous les temps, je choisis la solidarité.',
  },
  {
    id: 'orthographe',
    title: 'Orthographe',
    tagline: 'Écrire avec soin et accorder nos paroles',
    description:
      'Travaille les sons, le genre, le nombre et les accords du verbe et de l’adjectif sur des textes dédiés au vivre-ensemble à l’école.',
    chapterRange: 'Chapitres 34 à 48',
    imageUrl: themeOrthographeImg,
    palette: {
      primary: '#D97706',
      primaryHover: '#B45309',
      softBg: '#FFFBEB',
      softBorder: '#FDE68A',
      text: '#92400E',
      ring: '#D97706',
      barBg: '#D97706',
      badgeFill: '#D97706',
    },
    subsections: [
      'L’orthographe lexicale',
      'Le nombre et le genre du nom',
      'L’accord du verbe',
      'L’accord de l’adjectif et la formation de l’adverbe',
    ],
    masterBadgeName: 'Gardien de l’Orthographe',
    masterBadgeMotto: 'J’accorde mes mots comme j’accorde mon respect.',
  },
  {
    id: 'lexique',
    title: 'Lexique',
    tagline: 'Choisir les mots justes pour apaiser et exprimer ses émotions',
    description:
      'Explore les familles de mots, préfixes, suffixes, dictionnaire, champs lexicaux, synonymes, antonymes et homonymes pour mieux s’exprimer.',
    chapterRange: 'Chapitres 49 à 68',
    imageUrl: themeLexiqueImg,
    palette: {
      primary: '#DB2777',
      primaryHover: '#BE185D',
      softBg: '#FDF2F8',
      softBorder: '#FBCFE8',
      text: '#9D174D',
      ring: '#DB2777',
      barBg: '#DB2777',
      badgeFill: '#DB2777',
    },
    subsections: [
      'Mieux s’exprimer',
      'La dérivation',
      'Le dictionnaire',
      'Le champ lexical',
      'Les synonymes',
      'Les antonymes',
      'Les homonymes lexicaux',
      'Récapitulatif',
    ],
    masterBadgeName: 'Explorateur du Lexique',
    masterBadgeMotto: 'Les mots bienveillants éclairent toute l’école.',
  },
];

export const THEME_BY_ID: Record<ThemeId, ThemeMeta> = {
  grammaire: THEMES[0],
  conjugaison: THEMES[1],
  orthographe: THEMES[2],
  lexique: THEMES[3],
};
