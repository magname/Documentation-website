import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// Mock user data
const defaultUser = {
  name: 'Demo User',
  email: 'demo.mifare2go@nxp.com',
  role: 'Administrator',
  avatar: null,
  initials: 'DU'
};

const storedUser = browser ? JSON.parse(localStorage.getItem('currentUser') || JSON.stringify(defaultUser)) : defaultUser;

export const currentUser = writable(storedUser);

if (browser) {
  currentUser.subscribe(value => {
    localStorage.setItem('currentUser', JSON.stringify(value));
  });
}

export function updateUser(userData) {
  currentUser.update(user => ({ ...user, ...userData }));
}

export function updatePassword(oldPassword, newPassword) {
  // Mock password update - in real app, this would call an API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: 'Password updated successfully' });
    }, 500);
  });
}