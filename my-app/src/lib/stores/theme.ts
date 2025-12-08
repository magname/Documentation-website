import { writable, type Writable } from 'svelte/store';
import { browser } from '$app/environment';

type Theme = 'light' | 'dark';

// Initialize from localStorage if available
const initialTheme: Theme = browser
  ? (localStorage.getItem('theme') as Theme) || 'light'
  : 'light';

export const theme: Writable<Theme> = writable(initialTheme);

// Subscribe to changes and persist
if (browser) {
  theme.subscribe((value) => {
    localStorage.setItem('theme', value);
    document.documentElement.setAttribute('data-theme', value);
  });
}
