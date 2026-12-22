import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, Clock } from 'lucide-react';
import ArticleCover from '../components/ArticleCover.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import NotFound from './NotFound.jsx';
import ContentSection, { anchor } from '../components/ContentSection.jsx';
import useSeo from '../lib/useSeo.js';
import { getArticle, relatedArticles, formatDate } from '../data/articles.js';

function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold sm:text-3xl">Veelgestelde vragen</h2>
      <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {items.map((f, i) => (
          <div key={f.q}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left font-bold hover:text-brand-400">
              {f.q}
              <ChevronDown className={`h-5 w-5 shrink-0 text-brand-500 transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <p className="pb-5 leading-relaxed text-zinc-400">{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Article({ article }) {
  useSeo(`${article.title} | Omni IPTV`, article.description);
  const related = relatedArticles(article);

  return (
    <article className="py-10">
      <div className="container-x">
        <nav aria-label="Kruimelpad" className="flex flex-wrap items-center gap-1 text-sm text-zinc-500">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/blog" className="hover:text-white">Blog</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-zinc-300">{article.title}</span>
        </nav>

        <header className="mx-auto mt-8 max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">{article.category}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">{article.title}</h1>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-zinc-500">
            {formatDate(article.date)} · <Clock className="h-4 w-4" /> {article.readTime} min lezen
          </p>
        </header>

        <div className="mt-10 aspect-[21/9] overflow-hidden rounded-xl border border-white/10">
          <ArticleCover article={article} large />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="max-w-3xl">
            <p className="text-xl leading-relaxed text-white">{article.intro}</p>
            {article.sections.map((s, i) => <ContentSection key={s.h} s={s} i={i} />)}
            {article.faq?.length > 0 && <Faq items={article.faq} />}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-white/10 bg-ink-900 p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-400">In dit artikel</p>
              <ol className="mt-4 space-y-2 text-sm">
                {article.sections.map((s, i) => (
                  <li key={s.h}><a href={`#${anchor(i)}`} className="text-zinc-300 hover:text-brand-400">{s.h}</a></li>
                ))}
              </ol>
            </div>
            <div className="rounded-xl bg-[#f0233c] p-6 text-center">
              <p className="text-xl font-bold">Klaar om te kijken?</p>
              <p className="mt-2 text-sm text-white/90">Premium IPTV al vanaf €25. Geen contract, geen automatische verlenging.</p>
              <a href="/#pricing" className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#f0233c] hover:bg-zinc-100">Bekijk abonnementen</a>
            </div>
          </aside>
        </div>

        <section className="mt-20 border-t border-white/10 pt-12">
          <h2 className="text-center text-3xl font-bold">Lees ook</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </section>
      </div>
    </article>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  // key forces a fresh state (FAQ open item) when navigating between articles
  return article ? <Article key={article.slug} article={article} /> : <NotFound />;
}
