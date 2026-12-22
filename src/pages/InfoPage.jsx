import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ContentSection from '../components/ContentSection.jsx';
import NotFound from './NotFound.jsx';
import useSeo from '../lib/useSeo.js';
import { getPage } from '../data/pages.js';
import { formatDate } from '../data/articles.js';

function Page({ page }) {
  useSeo(`${page.title} | Omni IPTV`, page.description);
  const cta = page.cta ?? { label: 'Bekijk abonnementen', href: '/#pricing' };
  return (
    <article className="py-10">
      <div className="container-x">
        <nav aria-label="Kruimelpad" className="flex flex-wrap items-center gap-1 text-sm text-zinc-500">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-zinc-300">{page.title}</span>
        </nav>

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">{page.group}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{page.title}</h1>
          {page.legal && <p className="mt-3 text-sm text-zinc-500">Laatst bijgewerkt: {formatDate(page.updated)}</p>}
          <p className="mt-8 text-xl leading-relaxed text-white">{page.intro}</p>
          {page.sections.map((s, i) => <ContentSection key={s.h} s={s} i={i} />)}

          {!page.legal && (
            <div className="mt-14 rounded-xl bg-[#f0233c] p-8 text-center">
              <p className="text-2xl font-bold">Klaar om te kijken?</p>
              <p className="mt-2 text-white/90">Premium IPTV al vanaf €25. Geen contract, geen automatische verlenging.</p>
              <a href={cta.href} className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#f0233c] hover:bg-zinc-100">{cta.label}</a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function InfoPage() {
  const { slug } = useParams();
  const page = getPage(slug);
  return page ? <Page key={page.slug} page={page} /> : <NotFound />;
}
