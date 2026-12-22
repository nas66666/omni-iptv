import AssetImage from './AssetImage.jsx';
import { features } from '../data/content.js';

export default function FeatureStrip() {
  return (
    <section className="py-16">
      <div className="container-x">
        <h2 className="section-title">Waarom IPTV kopen bij Omni IPTV?</h2>
        <div className="mt-8 grid gap-2 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="overflow-hidden rounded-2xl border-2 border-[#2a2f3a] bg-ink-900 text-center">
              <div className="aspect-video bg-ink-800">
                <AssetImage name={f.asset} />
              </div>
              <div className="px-8 pb-10 pt-6">
                <h3 className="font-display text-3xl font-bold leading-tight">{f.title}</h3>
                <p className="mt-6 text-lg leading-relaxed text-white/90">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
