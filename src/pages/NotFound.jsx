import { Link } from 'react-router-dom';
import useSeo from '../lib/useSeo.js';

export default function NotFound() {
  useSeo('Pagina niet gevonden | Omni IPTV');
  return (
    <div className="container-x py-32 text-center">
      <p className="text-8xl font-bold text-brand-500">404</p>
      <h1 className="mt-4 text-3xl font-bold">Pagina niet gevonden</h1>
      <p className="mt-3 text-zinc-400">Deze pagina bestaat niet (meer). Bekijk onze blog of ga terug naar de homepage.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link to="/" className="btn-red px-6 py-3">Naar home</Link>
        <Link to="/blog" className="btn-ghost px-6 py-3">Naar de blog</Link>
      </div>
    </div>
  );
}
