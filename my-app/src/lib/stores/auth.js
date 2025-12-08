import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Initialize from localStorage if available
const storedAuth = browser ? localStorage.getItem('isAuthenticated') === 'true' : false;
export const isAuthenticated = writable(storedAuth);

// Subscribe to changes and persist
if (browser) {
  isAuthenticated.subscribe(value => {
    localStorage.setItem('isAuthenticated', value.toString());
  });
}

export function login(username, password) {
  // Static login - any non-empty credentials work
  if (username && password) {
    isAuthenticated.set(true);
    return true;
  }
  return false;
}

export function logout() {
  isAuthenticated.set(false);
  if (browser) {
    localStorage.removeItem('isAuthenticated');
  }
}