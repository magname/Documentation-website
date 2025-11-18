import { docsIndex } from '$lib/data/docsIndex';

/**
 * Get the documentation index
 * @returns {Object} Documentation structure
 */
export function getDocsIndex() {
  // TODO: Replace with API call to backend
  return docsIndex;
}

/**
 * Get a document by its slug
 * @param {string} slug - Document slug
 * @returns {Object|null} Document metadata
 */
export function getDocBySlug(slug) {
  for (const section of docsIndex.sections) {
    const doc = section.items.find(item => item.slug === slug);
    if (doc) {
      return {
        ...doc,
        section: section.title
      };
    }
  }
  return null;
}

/**
 * Get breadcrumbs for a document path
 * @param {string} pathname - Current path
 * @returns {Array<{label: string, href: string}>} Breadcrumb items
 */
export function getBreadcrumbs(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const breadcrumbs = [{ label: 'Home', href: '/' }];
  
  let currentPath = '';
  for (let i = 0; i < parts.length; i++) {
    currentPath += '/' + parts[i];
    const label = parts[i]
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    breadcrumbs.push({ label, href: currentPath });
  }
  
  return breadcrumbs;
}