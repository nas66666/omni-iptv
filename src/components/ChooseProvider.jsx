import { Star } from 'lucide-react';
import Icon from './Icon.jsx';
import AssetImage from './AssetImage.jsx';
import { stats } from '../data/content.js';

export default function ChooseProvider() {
  return (
    <section id="choose" className="py-20">
      <div className="container-x">
        <h2 className="section-title text-4xl sm:text-6xl">Hoe kies je de juiste IPTV-aanbieder uit het grote aanbod?</h2>
        <p className="font-display mt-8 text-center text-2xl font-bold">Stream het hele seizoen en selecteer shows</p>
        <p className="section-sub max-w-6xl text-zinc-300">
          Met zoveel IPTV aanbieders op de markt is kiezen niet makkelijk. Bij Omni IPTV vindt u live sport, zoals{' '}
          <a href="/blog" className="text-blue-500 underline">Eredivisie kijken met IPTV</a>, films, series en internationaal
          entertainment op één plek. Bekijk hieronder ons aanbod en ontdek waarom duizenden klanten in Nederland en België voor ons kiezen.
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <li key={n} className="aspect-[2/3] overflow-hidden rounded-xl bg-ink-900">
              <AssetImage name={`choose-${n}`} />
            </li>
          ))}
        </ul>

        <p className="mt-10 flex items-center justify-center gap-2 text-sm">
          <span className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="grid h-5 w-5 place-items-center bg-brand-500"><Star className="h-3.5 w-3.5 fill-white text-white" /></span>
            ))}
          </span>
          uitstekend beoordeeld door onze klanten
        </p>

        <div className="mx-auto mt-20 grid max-w-5xl sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-4 text-center ${['bg-gradient-to-r from-ink-950 to-[#13202a]', 'bg-[#13202a]', 'bg-gradient-to-r from-[#13202a] to-black'][i]}`}>
              <Icon name={s.icon} className="mx-auto h-16 w-16 text-brand-500" strokeWidth={2.2} />
              <div className="font-display mt-6 text-6xl font-bold">{s.value}</div>
              <div className="mt-4 text-xl font-bold uppercase text-zinc-300">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center">
            <h3 className="font-display text-3xl font-bold">Op welke apparaten werkt IPTV?</h3>
            <p className="mt-6 text-lg leading-relaxed text-zinc-300">
              Onze IPTV service werkt op al uw apparaten: Smart TV’s, Android-boxen en -telefoons, Apple-apparaten, Amazon Fire
              Stick, KODI en MAG box. Thuis of onderweg: installeer binnen enkele minuten en kijk naar meer dan 17.000 kanalen, waar u ook bent.
            </p>
            <a href="#pricing" className="btn-red btn-ring mt-8 px-7 py-3.5 text-lg">Een bestelling plaatsen</a>
          </div>
          <div className="mx-auto aspect-[768/460] w-full max-w-xl">
            <AssetImage name="devices-banner" fit="contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
