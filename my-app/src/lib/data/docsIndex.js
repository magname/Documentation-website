/**
 * Documentation structure and metadata
 * This will be replaced with API calls to fetch from database/Bitbucket/Confluence
 */
export const docsIndex = {
  sections: [
    {
      title: 'Introduction',
      slug: 'introduction',
      items: [
        {
          title: 'Introduction',
          slug: 'introduction',
          path: '/docs/introduction'
        }
      ]
    },
    {
      title: 'Getting Started',
      slug: 'getting-started',
      items: [
        {
          title: 'Getting Started',
          slug: 'getting-started',
          path: '/docs/getting-started'
        }
      ]
    },
    {
      title: 'Architecture',
      slug: 'architecture',
      items: [
        {
          title: 'Architecture Overview',
          slug: 'architecture',
          path: '/docs/architecture'
        }
      ]
    },
    {
      title: 'API',
      slug: 'api',
      items: [
        {
          title: 'API Overview',
          slug: 'overview',
          path: '/docs/api/overview'
        }
      ]
    },
    {
      title: 'FAQ',
      slug: 'faq',
      items: [
        {
          title: 'FAQ',
          slug: 'faq',
          path: '/docs/faq'
        }
      ]
    }
  ]
};

/**
 * Get the full documentation index
 * TODO: Replace with API call
 */
export function getDocsIndex() {
  return docsIndex;
}

/**
 * Find a document by its slug
 * TODO: Replace with API call
 */
// @ts-ignore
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