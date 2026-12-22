import { Check, ShoppingCart, MonitorUp, Laugh } from 'lucide-react';
import { orderSteps } from '../data/content.js';

function Wave({ flip }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={`absolute inset-x-0 h-12 w-full text-ink-950 ${flip ? 'bottom-0 rotate-180' : 'top-0'}`} aria-hidden="true">
      <path fill="currentColor" d="M0 0h1440v22c-120 14-260 30-420 18S760 6 600 12 300 44 160 40 40 26 0 22z" />
    </svg>
  );
}

const art = [
  <span key="a" className="relative inline-block">
    <ShoppingCart className="h-32 w-32 text-white" strokeWidth={2.2} />
    <span className="absolute -right-4 -top-2 grid h-14 w-14 place-items-center rounded-full bg-fuchsia-600"><Check className="h-8 w-8" strokeWidth={4} /></span>
  </span>,
  <MonitorUp key="b" className="h-32 w-32 text-white" strokeWidth={2.2} />,
  <Laugh key="c" className="h-28 w-28 text-white" strokeWidth={2.2} />,
];

export default function RedBand() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,#a50d0d_0%,#5a0a0c_55%,#1a0a0c_100%)] py-24">
      <Wave />
      <div className="container-x relative max-w-6xl">
        <h2 className="section-title text-4xl sm:text-6xl">Hoe bestel je een IPTV-abonnement?</h2>
        <div className="mt-12 space-y-10">
          {orderSteps.map((s, i) => {
            const textFirst = i % 2 === 1;
            return (
              <div key={s.title} className="grid items-center gap-6 md:grid-cols-2">
                <div className={`flex justify-center ${textFirst ? 'md:order-2' : ''}`}>{art[i]}</div>
                <div className={textFirst ? 'md:order-1' : ''}>
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-5 leading-relaxed text-white/50">{s.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Wave flip />
    </section>
  );
}
