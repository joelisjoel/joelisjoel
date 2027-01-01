// Design tokens: the single place to restyle the whole video.
// The P vs NP view's own palette (pnp/pages/tug_v2.html, game.html): near-black green ground, grey-green structure,
// blue for Equal (P = NP), red for Not equal (P ≠ NP), pale for Truth, amber for "look here".
export const W = 1920, H = 1080, FPS = 30;

export const C = {
  bg:      '#090c0b',
  field:   '#141a17',
  stands:  '#0b0f0d',
  shelf:   '#10150f',
  rule:    '#25302b',
  line:    '#26332c',
  fg:      '#eef1ef',
  muted:   '#98a59e',
  eq:      '#4da3ff',
  eqZone:  '#0f1c2b',
  neq:     '#ff5f64',
  neqZone: '#2a1416',
  tru:     '#d6ddd9',
  refuted: '#c98a8d',
  amber:   '#ffb547',
  // names the shared kit (g.js) uses
  cyan:    '#eef1ef',
  blue:    '#4da3ff',
  ice:     '#ffffff',
  dim:     'rgba(238,241,239,0.45)',
  amberHi: '#ffd08a',
  red:     '#ff5f64',
  green:   '#7fd6a0',
  grid:    'rgba(152,165,158,0.10)',
  gridHot: 'rgba(152,165,158,0.25)',
  accent:  '#ffb547',   // words that carry no data (a kicker, an address); applyLook can change it
};

export const FONT = {
  title: '"Big Shoulders", "Arial Narrow", sans-serif',   // display
  mono:  '"IBM Plex Mono", monospace',                     // numbers, ids, labels
  sans:  '"Work Sans", sans-serif',                        // captions and statements
};

// Glow strength (shadowBlur px): kept low, this look is printed rather than neon.
export const GLOW = { s: 0, m: 4, l: 10 };

// The look of Jan 1, 2027, for a video whose overlays.json has a "look": { display, accent }. A video without one keeps the look it was made with.
//   display  "bricolage": Bricolage Grotesque for the title and the headlines, in sentence case ("P ≠ NP" takes its sign from Work Sans)
//   accent   the colour of words that carry no data. "white" here, because amber marks things on the map.
export const LOOK = { on: false };
const ACCENT = { white: C.fg, amber: C.amber, neutral: C.muted };
export function applyLook(look) {
  if (look.display !== 'bricolage' || !ACCENT[look.accent]) throw new Error('look: display must be "bricolage", accent white, amber or neutral');
  LOOK.on = true; FONT.title = '"Bricolage Grotesque", "Work Sans", sans-serif'; C.accent = ACCENT[look.accent];
}
