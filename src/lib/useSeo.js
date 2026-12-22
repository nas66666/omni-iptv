import { useEffect } from 'react';

// Sets the tab title and meta description per page (SPA). For crawler-visible SEO, prerender or SSR the routes.
export default function useSeo(title, description) {
  useEffect(() => {
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    if (description) tag.content = description;
  }, [title, description]);
}
