import { Link } from 'react-router-dom';
import { blogs } from '../data/content.js';

// Long-form SEO blog teasers in two columns. Point `href` at real article pages once they exist.
export default function BlogGrid() {
  return (
    <section id="blog" className="scroll-mt-24 py-20">
      <div className="container-x grid gap-x-16 gap-y-14 md:grid-cols-2">
        {blogs.map((b) => (
          <article key={b.q}>
            <h2 className="text-2xl font-bold leading-snug sm:text-3xl"><Link to={`/blog/${b.slug}`} className="hover:text-brand-400">{b.q}</Link></h2>
            {b.body.map((p, i) => (
              <p key={i} className="mt-5 leading-relaxed text-zinc-300">
                {p}
                {i === b.body.length - 1 && b.more && (
                  <>
                    {' '}
                    <Link to={`/blog/${b.slug}`} className="text-blue-500 underline hover:text-blue-400">{b.more}</Link>.
                  </>
                )}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}
