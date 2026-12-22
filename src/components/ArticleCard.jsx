import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import ArticleCover from './ArticleCover.jsx';
import { formatDate } from '../data/articles.js';

export default function ArticleCard({ article }) {
  return (
    <Link to={`/blog/${article.slug}`} className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-ink-900 transition hover:-translate-y-1 hover:border-brand-500/60">
      <div className="aspect-[16/9] overflow-hidden">
        <ArticleCover article={article} className="transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-400">{article.category}</p>
        <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-brand-400">{article.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-400">{article.description}</p>
        <p className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
          {formatDate(article.date)} · <Clock className="h-3 w-3" /> {article.readTime} min lezen
        </p>
      </div>
    </Link>
  );
}
