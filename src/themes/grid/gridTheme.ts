// Hallmark Grid, expressed as an Astryx theme: white poster stock, blue-black ink,
// a flat ultramarine field and one Swiss red mark. Values mirror styles/tokens.css.
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

const paper = 'oklch(97.5% 0.005 90)';
const paper2 = 'oklch(94.2% 0.006 90)';
const ink = 'oklch(19% 0.022 266)';
const ink2 = 'oklch(31% 0.02 266)';
const muted = 'oklch(47% 0.016 266)';
const rule = 'oklch(87.5% 0.008 90)';
const field = 'oklch(44% 0.2 266)';
const mark = 'oklch(57% 0.215 29)';

export const colorModes = ['light'];

export const gridTheme = defineTheme({
  name: 'grid',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.25},
    body: {family: 'Radio Canada', fallbacks: 'ui-sans-serif, system-ui, sans-serif'},
    heading: {
      family: 'Radio Canada Big',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
      weight: 'bold',
    },
  },
  radius: {base: 0, multiplier: 0},
  motion: {fast: 120, medium: 220, ratio: 0.75},
  tokens: {
    '--color-background-body': paper,
    '--color-background-surface': paper,
    '--color-background-card': paper,
    '--color-background-muted': paper2,
    '--color-background-inverted': ink,
    '--color-text-primary': ink,
    '--color-text-secondary': muted,
    '--color-icon-primary': ink,
    '--color-border': rule,
    // Grid's primary control is ink, so the accent is ink; the ultramarine field
    // is the blue background token.
    '--color-accent': ink,
    '--color-on-accent': paper,
    '--color-text-accent': ink,
    '--color-background-blue': field,
    '--color-error': mark,
    '--color-background-red': mark,
    '--focus-outline-color': field,
    '--focus-outline-width': '2px',
    '--focus-outline-offset': '2px',
  },
  components: {
    button: {
      base: {borderRadius: '0', minHeight: '52px', fontWeight: '500'},
    },
  },
  onDark: {
    tokens: {
      '--color-text-primary': paper,
      '--color-text-secondary': paper,
      '--color-icon-primary': paper,
      '--focus-outline-color': paper,
    },
  },
});

