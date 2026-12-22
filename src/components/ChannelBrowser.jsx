import { useMemo, useState } from 'react';
import { Search, Radio, Film } from 'lucide-react';
import { channelCategories, channels } from '../data/content.js';

export default function ChannelBrowser() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return channels.filter(
      (c) => (cat === 'All' || c.category === cat) && (!q || c.name.toLowerCase().includes(q))
    );
  }, [cat, query]);

  return (
    <section id="channels" className="scroll-mt-24 py-20">
      <div className="container-x">
        <h2 className="section-title">Channel & VOD lineup</h2>
        <p className="section-sub">Search the lineup or filter by category. Names shown are sample placeholders.</p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-ink-900 p-4 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Channel categories">
              {channelCategories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    cat === c ? 'bg-brand-500 text-white' : 'bg-ink-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block lg:w-72">
              <span className="sr-only">Search channels</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search channels…"
                className="w-full rounded-md border border-white/10 bg-ink-950 py-2 pl-9 pr-3 text-sm placeholder:text-zinc-500 focus:border-brand-500 focus:outline-none"
              />
            </label>
          </div>

          <p className="mt-4 text-xs text-zinc-500">{results.length} result{results.length === 1 ? '' : 's'}</p>

          {results.length ? (
            <ul className="mt-3 grid max-h-96 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((c) => (
                <li key={c.name} className="flex items-center gap-3 rounded-lg bg-ink-800 px-4 py-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-500/15 text-brand-500">
                    {c.type === 'Live' ? <Radio className="h-4 w-4" /> : <Film className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{c.name}</p>
                    <p className="text-xs text-zinc-500">{c.category} · {c.type}</p>
                  </div>
                  <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${c.quality === '4K' ? 'bg-brand-500 text-white' : 'bg-ink-600 text-zinc-300'}`}>
                    {c.quality}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-12 text-center text-sm text-zinc-500">No channels match “{query}”.</p>
          )}
        </div>
      </div>
    </section>
  );
}
