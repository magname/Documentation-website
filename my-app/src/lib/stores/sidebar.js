import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Mobile sidebar state (drawer)
export const sidebarOpen = writable(false);

// Desktop sidebar collapsed state
const storedCollapsed = browser ? localStorage.getItem('sidebarCollapsed') === 'true' : false;
export const sidebarCollapsed = writable(storedCollapsed);

// Subscribe to changes and persist
if (browser) {
  sidebarCollapsed.subscribe(value => {
    localStorage.setItem('sidebarCollapsed', value.toString());
  });
}

// Toggle mobile sidebar (drawer)
export function toggleSidebar() {
  sidebarOpen.update(n => !n);
}

// Close mobile sidebar
export function closeSidebar() {
  sidebarOpen.set(false);
}

// Toggle desktop collapse
export function toggleCollapse() {
  sidebarCollapsed.update(n => !n);
}