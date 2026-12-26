import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE = 'https://omniptv-tv.com';

// During prerendering (scripts/prerender.mjs) the page's SEO values are collected here
// and written into that page's static HTML, so crawlers see them without running JavaScript.
export const ssrSeo = { current: null };

function setMeta(selector, create, attr, value) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = create();
    document.head.appendChild(tag);
  }
  tag.setAttribute(attr, value);
}

// Sets the title, meta description and canonical URL (always https, no trailing slash) per page.
export default function useSeo(title, description) {
  const { pathname } = useLocation();
  const path = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const canonical = SITE + path;
  if (typeof window === 'undefined') ssrSeo.current = { title, description, canonical };

  useEffect(() => {
    document.title = title;
    if (description) {
      setMeta('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }), 'content', description);
    }
    setMeta('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', canonical);
  }, [title, description, canonical]);
}
