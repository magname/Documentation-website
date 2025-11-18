/**
 * Generate table of contents from HTML content
 * @param {string} html - HTML content
 * @returns {Array<Object>} TOC items with id, text, and level
 */
export function generateTOC(html) {
  if (!html) return [];
  
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const headings = doc.querySelectorAll('h2, h3, h4');
  
  return Array.from(headings).map(heading => ({
    id: heading.id,
    text: heading.textContent,
    level: parseInt(heading.tagName.substring(1))
  }));
}

/**
 * Generate TOC from a DOM element
 * @param {HTMLElement} element - Container element
 * @returns {Array<Object>} TOC items
 */
export function generateTOCFromElement(element) {
  if (!element) return [];
  
  const headings = element.querySelectorAll('h2, h3, h4');
  
  return Array.from(headings).map(heading => ({
    id: heading.id,
    text: heading.textContent,
    level: parseInt(heading.tagName.substring(1))
  }));
}