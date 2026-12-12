// Theme palettes for the page composer's Theme card.
//
// SOURCE OF TRUTH is ez-view — keep these in sync by hand when it changes:
//  - THEME_PRESETS mirrors `COLOR_PRESETS` in
//    ez-view/src/templates/edit-template.txt (the content editor's colour panel)
//  - THEME_DEFAULTS mirrors the settable pairs in the first `:root` block of
//    ez-view/src/templates/css-template.txt
//  - the variable names are `SETTABLE_COLOR_VARIABLES` in
//    ez-view/src/view-page/page.controller.ts, and ez-api validates writes
//    against its own copy in ez-api/src/common/theme-colors.ts
//
// Today the template default is exactly the Slate preset, so a page with no
// saved colours shows Slate as active. That is computed below rather than
// assumed, so it stays right if either side changes.

import { PageColorVariable } from '../models';

export interface ThemePreset {
  name: string;
  /** Page, wash, dark and accent — the four backgrounds, for the swatch. */
  preview: [string, string, string, string];
  colors: Record<string, string>;
}

export const THEME_DEFAULTS: Record<string, string> = {
  '--surface': '#ffffff',
  '--on-surface': '#15181e',
  '--primary-color1': '#eef1f6',
  '--on-primary1': '#15181e',
  '--secondary-color1': '#1d2a44',
  '--on-secondary1': '#ffffff',
  '--accent-color1': '#8e4e00',
  '--on-accent1': '#ffffff',
};

export const THEME_PRESETS: ThemePreset[] = [
  {
    name: 'Slate',
    preview: ['#ffffff', '#eef1f6', '#1d2a44', '#8e4e00'],
    colors: {
      '--surface': '#ffffff', '--on-surface': '#15181e',
      '--primary-color1': '#eef1f6', '--on-primary1': '#15181e',
      '--secondary-color1': '#1d2a44', '--on-secondary1': '#ffffff',
      '--accent-color1': '#8e4e00', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Coral',
    preview: ['#fffaf6', '#fde3d8', '#4a1c22', '#a82d18'],
    colors: {
      '--surface': '#fffaf6', '--on-surface': '#241512',
      '--primary-color1': '#fde3d8', '--on-primary1': '#241512',
      '--secondary-color1': '#4a1c22', '--on-secondary1': '#ffffff',
      '--accent-color1': '#a82d18', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Sage',
    preview: ['#fafcf6', '#dcead8', '#1f3b2c', '#9c3f1a'],
    colors: {
      '--surface': '#fafcf6', '--on-surface': '#161d17',
      '--primary-color1': '#dcead8', '--on-primary1': '#161d17',
      '--secondary-color1': '#1f3b2c', '--on-secondary1': '#ffffff',
      '--accent-color1': '#9c3f1a', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Harbor',
    preview: ['#f7fbfe', '#d6e9f6', '#0e3554', '#0a5fa5'],
    colors: {
      '--surface': '#f7fbfe', '--on-surface': '#0f1f2b',
      '--primary-color1': '#d6e9f6', '--on-primary1': '#0f1f2b',
      '--secondary-color1': '#0e3554', '--on-secondary1': '#ffffff',
      '--accent-color1': '#0a5fa5', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Dune',
    preview: ['#fdf9ef', '#f2e4c2', '#3d2f1a', '#0d6466'],
    colors: {
      '--surface': '#fdf9ef', '--on-surface': '#231c10',
      '--primary-color1': '#f2e4c2', '--on-primary1': '#231c10',
      '--secondary-color1': '#3d2f1a', '--on-secondary1': '#ffffff',
      '--accent-color1': '#0d6466', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Orchid',
    preview: ['#fdfaff', '#eadcf5', '#35204f', '#7636a6'],
    colors: {
      '--surface': '#fdfaff', '--on-surface': '#1d1526',
      '--primary-color1': '#eadcf5', '--on-primary1': '#1d1526',
      '--secondary-color1': '#35204f', '--on-secondary1': '#ffffff',
      '--accent-color1': '#7636a6', '--on-accent1': '#ffffff',
    },
  },
  {
    name: 'Midnight',
    preview: ['#0c0f14', '#181d29', '#4a5a85', '#e8912b'],
    colors: {
      '--surface': '#0c0f14', '--on-surface': '#e8ebf2',
      '--primary-color1': '#181d29', '--on-primary1': '#e8ebf2',
      '--secondary-color1': '#4a5a85', '--on-secondary1': '#ffffff',
      '--accent-color1': '#e8912b', '--on-accent1': '#15181e',
    },
  },
  {
    name: 'Evergreen',
    preview: ['#0c1411', '#16241e', '#2a6650', '#7ed3a4'],
    colors: {
      '--surface': '#0c1411', '--on-surface': '#e6f0ea',
      '--primary-color1': '#16241e', '--on-primary1': '#e6f0ea',
      '--secondary-color1': '#2a6650', '--on-secondary1': '#ffffff',
      '--accent-color1': '#7ed3a4', '--on-accent1': '#0c1411',
    },
  },
];

/**
 * The colours a page actually renders with: its saved overrides on top of the
 * template defaults. ez-view layers them the same way, so a page that saved
 * only some variables (or none) still resolves to a full palette.
 */
export function effectiveThemeColors(
  saved: PageColorVariable[] | undefined,
): Record<string, string> {
  const colors = { ...THEME_DEFAULTS };
  for (const cv of saved ?? []) {
    if (cv.variable in colors && cv.value) colors[cv.variable] = cv.value.toLowerCase();
  }
  return colors;
}

/** The preset whose every variable matches, or null for a hand-tuned palette. */
export function activeThemePreset(
  saved: PageColorVariable[] | undefined,
): ThemePreset | null {
  const colors = effectiveThemeColors(saved);
  return (
    THEME_PRESETS.find((preset) =>
      Object.keys(colors).every(
        (variable) => preset.colors[variable]?.toLowerCase() === colors[variable],
      ),
    ) ?? null
  );
}
