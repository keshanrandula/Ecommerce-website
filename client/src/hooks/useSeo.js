import { useEffect } from 'react';

/**
 * Sets document title and meta description for each route to improve SEO.
 * @param {string} title - Page title
 * @param {string} description - Concise meta description
 */
export function useSeo(title, description) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | LankaCraft`;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

export default useSeo;
