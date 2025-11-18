import { writable } from 'svelte/store';

// Sidebar open/closed state for mobile
export const sidebarOpen = writable(false);

export function toggleSidebar() {
  sidebarOpen.update(value => !value);
}

export function closeSidebar() {
  sidebarOpen.set(false);
}