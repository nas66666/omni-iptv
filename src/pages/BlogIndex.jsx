import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ArticleCard from '../components/ArticleCard.jsx';
import useSeo from '../lib/useSeo.js';
import { articles, articleCategories } from '../data/articles.js';

export default function BlogIndex() {
  useSeo(
    'IPTV Blog, Gidsen & Handleidingen | Omni IPTV',
    'Alles over IPTV: uitleg, de beste apps en apparaten, installatiegidsen voor Smart TV en Fire TV Stick, en oplossingen voor storingen en buffering.'
  );
  const [cat, setCat] = useState('Alle');
  const [query, setQuery] = useState('');
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...articles]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((a) => (cat === 'Alle' || a.category === cat) && (!q || `${a.title} ${a.description}`.toLowerCase().includes(q)));
  }, [cat, query]);

  return (
    <div className="py-16">
      <div className="container-x">
        <p className="eyebrow">Blog</p>
        <h1 className="section-title mt-2 sm:text-6xl">IPTV gidsen en handleidingen</h1>
        <p className="section-sub max-w-4xl text-zinc-300">
          Nieuw met IPTV of wilt u het maximale uit uw abonnement halen? Hier vindt u uitleg, app- en apparaatvergelijkingen en
          stap-voor-stap handleidingen voor elk apparaat.
        </p>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Categorieën">
            {articleCategories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${cat === c ? 'bg-brand-500 text-white' : 'bg-ink-800 text-zinc-400 hover:text-white'}`}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="relative block lg:w-80">
            <span className="sr-only">Zoek artikelen</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Zoek in de blog…"
              className="w-full rounded-md border border-white/10 bg-ink-900 py-2 pl-9 pr-3 text-sm placeholder:text-zinc-500 focus:border-brand-500 focus:outline-none"
            />
          </label>
        </div>

        {list.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        ) : (
          <p className="py-20 text-center text-zinc-500">Geen artikelen gevonden voor “{query}”.</p>
        )}
      </div>
    </div>
  );
}
