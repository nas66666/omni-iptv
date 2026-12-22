import AssetImage from './AssetImage.jsx';
import { posters } from '../data/content.js';

export default function PosterRow() {
  // Three copies so the marquee never shows a gap on wide screens; copies 2 and 3 are hidden from assistive tech.
  const loop = [0, 1, 2].flatMap((copy) => posters.map((p) => ({ ...p, copy })));
  return (
    <section className="py-20">
      <div className="container-x">
        <h2 className="section-title uppercase">Welke live sport, films en series kun je streamen met IPTV?</h2>
        <p className="section-sub max-w-5xl">
          Met Omni IPTV kijkt u live sport zoals Formule 1, tennis, rugby, cricket en American football, plus de nieuwste bioscoopfilms en populairste series, van actie en sciencefiction tot drama en
          animatie, en natuurlijk ook tijdloze klassiekers. Onze VOD-bibliotheek groeit elke week, zodat u nieuwe titels snel kunt
          bekijken, gewoon naast al uw live tv-kanalen in één IPTV abonnement.
        </p>
      </div>
      <div className="group mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused]">
          {loop.map((p) => (
            <li
              key={`${p.asset}-${p.copy}`}
              aria-hidden={p.copy > 0 || undefined}
              className="aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-[28px] border-[3px] border-white bg-ink-800 sm:w-72"
            >
              <AssetImage name={p.asset} alt={p.copy > 0 ? '' : undefined} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
