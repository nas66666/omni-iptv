import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqAccordion } from '../data/content.js';

export default function FaqAccordion() {
  const [open, setOpen] = useState(-1);
  return (
    <section id="faq" className="scroll-mt-24 py-20">
      <div className="container-x max-w-5xl">
        <p className="text-center text-2xl font-bold">FAQ's</p>
        <h2 className="section-title mt-2 sm:text-6xl">Veel Gestelde Vragen</h2>
        <p className="mx-auto mt-6 max-w-4xl text-center leading-relaxed text-zinc-300">
          Heeft u een vraag over IPTV kopen, installatie of betalen? Hieronder vindt u de antwoorden op de meest gestelde vragen.
          Staat uw vraag er niet bij? Neem dan contact met ons op.
        </p>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faqAccordion.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-2 py-5 text-left text-lg font-bold hover:text-brand-400"
                >
                  {f.q}
                  <ChevronDown className={`h-5 w-5 shrink-0 text-brand-500 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-2 pb-6 leading-relaxed text-zinc-400">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
