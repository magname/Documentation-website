/**
 * Available documentation versions
 * This will be replaced with API calls to fetch available versions
 */
export const versions = [
  { value: 'v2.0', label: 'v2.0 (Latest)' },
  { value: 'v1.5', label: 'v1.5' },
  { value: 'v1.0', label: 'v1.0' }
];

export function getVersions() {
  return versions;
}

export function getDefaultVersion() {
  return versions[0].value;
}