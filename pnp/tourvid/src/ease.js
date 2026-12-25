// Timing helpers. All shots are pure functions of time, so these are
// plain math — no state, no tweens.
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
// Map x from [a,b] to [0,1], clamped. seg(t, 0.2, 0.5) = progress of a sub-step.
export const seg = (x, a, b) => clamp((x - a) / (b - a));
export const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
export const easeIn = t => Math.pow(clamp(t), 3);
export const easeInOut = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const backOut = t => { t = clamp(t); const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
// Square-wave blink, `hz` times per second.
export const blink = (t, hz = 2) => Math.floor(t * hz * 2) % 2 === 0;
// Decaying pulse that fires on every beat (120bpm => 0.5s). 1 on the beat -> 0.
export const beatPulse = (t, beat = 0.5, decay = 6) => Math.exp(-decay * ((t % beat + beat) % beat));

// Deterministic PRNG (mulberry32). Same seed => same sequence every frame.
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PI_DIGITS = '3.14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196';
