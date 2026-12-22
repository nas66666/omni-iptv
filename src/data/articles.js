import { blogArticles } from './articles-blog.js';
import { guideArticles } from './articles-guides.js';

export const articles = [...blogArticles, ...guideArticles];
export const articleCategories = ['Alle', ...new Set(articles.map((a) => a.category))];
export const getArticle = (slug) => articles.find((a) => a.slug === slug);
export const relatedArticles = (article, n = 3) =>
  [...articles.filter((a) => a.slug !== article.slug && a.category === article.category),
   ...articles.filter((a) => a.slug !== article.slug && a.category !== article.category)].slice(0, n);
export const formatDate = (d) => new Date(d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
export { blogArticles, guideArticles };
