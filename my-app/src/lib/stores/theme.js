import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Initialize from localStorage if available
const initialTheme = browser
  ? localStorage.getItem('theme') || 'light'
  : 'light';

export const theme = writable(initialTheme);

// Subscribe to changes and persist
if (browser) {
  theme.subscribe((value) => {
    localStorage.setItem('theme', value);
    document.documentElement.setAttribute('data-theme', value);
  });
}
