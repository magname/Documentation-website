// @ts-nocheck
import { writable } from 'svelte/store';
import { getDefaultVersion } from '$lib/data/versions';

// Selected documentation version
export const selectedVersion = writable(getDefaultVersion());

export function setVersion(version) {
  selectedVersion.set(version);
  // TODO: Trigger refetch of documentation for new version
}