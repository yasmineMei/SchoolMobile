// ============================================================
// src/theme/index.ts : le DESIGN SYSTEM de l'app (inspiré de la maquette Fineed)
// ============================================================
// Toutes les couleurs de l'app passent par ici. `useTheme()` renvoie la palette
// claire ou sombre selon le réglage du téléphone. Les valeurs qui ne dépendent pas
// du mode (arrondis, espacements, polices) sont exportées à part, plus bas.
//
// ⚠️ Les couleurs restent en hexadécimal à 6 chiffres : plusieurs composants
// ajoutent une opacité en collant 2 chiffres à la fin (`${t.primary}22` ≈ 13 %).
import { useColorScheme } from 'react-native';

// Un "type" décrit la forme de l'objet : les deux palettes doivent avoir les mêmes clés.
export type Theme = {
  // --- clés historiques (utilisées partout, ne pas renommer) ---
  bg: string; // fond des écrans (blanc cassé)
  card: string; // fond des cartes
  text: string; // texte principal
  muted: string; // texte secondaire
  border: string; // contours / séparateurs discrets
  primary: string; // accent vert citron (boutons principaux, onglet actif)
  onPrimary: string; // texte posé sur l'accent : NOIR
  danger: string;
  onDanger: string; // texte posé sur `danger` (pastille de non-lus)
  success: string;
  warning: string;
  info: string; // bleu des annonces « Info »
  // --- nouvelles clés (design Fineed) ---
  ink: string; // bouton "sombre" (filtre, flèche d'onboarding, Modifier)
  onInk: string; // texte / icône posé sur `ink`
  input: string; // fond des champs de saisie
  placeholder: string; // texte indicatif des champs
  tabBar: string; // fond de la barre d'onglets
  tabInactive: string; // icône d'onglet inactif
  shadow: string; // ombre douce : valeur CSS lue par `boxShadow` (iOS, Android et web)
  gradient: readonly [string, string, string]; // bandeau du profil (rose, bleu, orange)
};

const light: Theme = {
  bg: '#F8F7FB',
  card: '#FFFFFF',
  text: '#0B0B22',
  muted: '#8A8AA0',
  border: '#ECEBF3',
  primary: '#C8E63C',
  onPrimary: '#0B0B22',
  danger: '#E5484D',
  onDanger: '#FFFFFF',
  success: '#30A46C',
  warning: '#F5A524',
  info: '#3B82F6',
  ink: '#0B0B22',
  onInk: '#FFFFFF',
  input: '#FFFFFF',
  placeholder: '#A9A9BC',
  tabBar: '#FFFFFF',
  tabInactive: '#A9A9BC',
  shadow: '0px 4px 16px rgba(11, 11, 34, 0.06)',
  gradient: ['#F9A8D4', '#93C5FD', '#FDBA74'],
};

// En sombre, le bouton "ink" s'inverse (clair sur fond sombre), sinon il serait invisible.
const dark: Theme = {
  bg: '#09091C',
  card: '#15152E',
  text: '#F4F4FA',
  muted: '#9B9BB4',
  border: '#25253F',
  primary: '#C8E63C',
  onPrimary: '#0B0B22',
  danger: '#FF6B6E',
  onDanger: '#FFFFFF',
  success: '#4CC38A',
  warning: '#FFB547',
  info: '#60A5FA',
  ink: '#F4F4FA',
  onInk: '#0B0B22',
  input: '#15152E',
  placeholder: '#6E6E8A',
  tabBar: '#15152E',
  tabInactive: '#6E6E8A',
  shadow: '0px 4px 16px rgba(0, 0, 0, 0.35)',
  gradient: ['#9D4C7A', '#3D5A99', '#A8612F'],
};

// Hook : renvoie la palette qui correspond au mode clair/sombre du téléphone.
export function useTheme(): Theme {
  return useColorScheme() === 'dark' ? dark : light;
}

// Arrondis (identiques en clair et en sombre). `as const` fige les valeurs.
export const radius = { sm: 12, input: 16, card: 20, pill: 999 } as const;

// Espacements.
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

// Barre d'onglets "flottante" : hauteur et écart avec le bas de l'écran.
export const TAB_BAR = { height: 68, gap: 12 } as const;

// Polices Inter (chargées dans app/_layout.tsx). Avec une police personnalisée, chaque
// graisse est une police à part : on écrit `fontFamily: fonts.bold` et PAS `fontWeight`
// (sinon Android/iOS peuvent retomber sur la police système).
export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
} as const;
