import { createPersistentStore, oneOf } from './persistent-store';

export const THEMES = ['light', 'dark'] as const;
export type Theme = (typeof THEMES)[number];

const prefersDark = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

// The key is also read by the inline script in index.html.
export const themeStore = createPersistentStore<Theme>('kurs:theme', prefersDark ? 'dark' : 'light', oneOf(THEMES));
