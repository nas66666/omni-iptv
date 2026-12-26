import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App.jsx';
import { ssrSeo } from './lib/useSeo.js';

export function render(url) {
  ssrSeo.current = null;
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
  return { html, seo: ssrSeo.current };
}
