import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Initialize theme from localStorage or default to 'light'
const storedTheme = browser ? localStorage.getItem('theme') : null;
export const theme = writable(storedTheme || 'light');

// Subscribe to theme changes and update localStorage + document
if (browser) {
  theme.subscribe(value => {
    localStorage.setItem('theme', value);
    document.documentElement.setAttribute('data-theme', value);
  });
}

export function toggleTheme() {
  theme.update(current => current === 'light' ? 'dark' : 'light');
}