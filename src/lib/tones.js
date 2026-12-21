// Color tones defined in index.css.
export const TONES = ["tone-indigo", "tone-coral", "tone-teal", "tone-amber"];

/** Tone class for the nth item in a list, cycling through the palette. */
export const toneAt = (i) => TONES[i % TONES.length];
