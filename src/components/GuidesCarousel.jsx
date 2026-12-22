import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Icon from './Icon.jsx';
import Img from './Img.jsx';
import { guides } from '../data/content.js';

export default function GuidesCarousel() {
  const track = useRef(null);
  const scroll = (dir) => track.current?.scrollBy({ left: dir * 300, behavior: 'smooth' });

  return (
    <section id="guides" className="scroll-mt-24 py-20">
      <div className="container-x">
        <h2 className="font-display text-center text-3xl font-bold">Ontdek al onze IPTV gidsen en handleidingen</h2>
        <p className="mx-auto mt-6 max-w-5xl text-center leading-relaxed text-zinc-300">
          Nieuw met IPTV of wilt u het maximale uit uw abonnement halen? Onze uitgebreide gidsen en handleidingen helpen u op weg.
          Van installatie op uw Smart TV of Fire Stick tot het instellen van de EPG en het oplossen van veelvoorkomende problemen:
          alles wordt stap voor stap uitgelegd.
        </p>
        <div className="relative mt-12">
          <button onClick={() => scroll(-1)} aria-label="Vorige" className="absolute left-3 top-48 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-black shadow">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button onClick={() => scroll(1)} aria-label="Volgende" className="absolute right-3 top-48 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-black shadow">
            <ArrowRight className="h-4 w-4" />
          </button>
          <div ref={track} className="flex snap-x gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none]">
            {guides.map((g) => (
              <Link key={g.slug} to={`/blog/${g.slug}`} className="group flex w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-sm">
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-black via-[#0c0f18] to-[#141826]">
                  <Img src={g.image} alt={g.title}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(225,29,72,0.35),transparent_55%)]" />
                    <div className="absolute left-5 top-1/3 z-10 max-w-[58%]">
                      <span className="block h-0.5 w-6 bg-brand-500" />
                      <p className="mt-3 text-lg font-bold leading-tight">{g.label}</p>
                      <p className="mt-2 text-[10px] text-brand-500">Omni IPTV</p>
                    </div>
                    <Icon name={g.art} className="absolute -right-4 top-1/2 h-28 w-28 -translate-y-1/2 text-brand-500 transition group-hover:scale-110" strokeWidth={1.2} />
                  </Img>
                </div>
                <div className="flex-1 bg-[#efefef] px-5 pb-16 pt-6 text-center">
                  <p className="text-lg text-[#0b3a8a] underline">{g.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
