import Icon from './Icon.jsx';
import { trust } from '../data/content.js';

export default function TrustSection() {
  return (
    <section className="py-16">
      <div className="container-x">
        <p className="font-display text-center text-sm font-bold uppercase tracking-[0.25em]">Vertrouwen & zekerheid</p>
        <h2 className="section-title mt-4">Veilig IPTV kopen, zonder risico</h2>
        <div className="mt-14 grid md:grid-cols-3">
          {trust.map((t) => (
            <div key={t.title} className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#232a38] to-[#161b25] px-10 pb-14 pt-12 text-center">
              <Icon name={t.icon} className="mx-auto h-16 w-16 text-brand-500" strokeWidth={2.4} />
              <h3 className="mt-8 text-3xl font-bold">{t.title}</h3>
              <p className="mt-6 text-lg leading-relaxed text-white/90">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-5xl rounded-2xl border border-brand-500 bg-[#141821] px-6 py-10 text-center sm:px-12">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">Controleer dat u op de juiste website bent</h3>
          <p className="mt-5 leading-relaxed text-zinc-300">
            Helaas trekt de IPTV-markt ook nepwebsites aan die bekende namen kopiëren. Daarom zwart op wit: de enige officiële
            website van Omni IPTV is <strong className="text-white">omniptv-tv.com</strong>.
          </p>
          <p className="mt-4 leading-relaxed text-zinc-300">
            Domeinen met extra streepjes of andere extensies zijn <strong className="text-white">niet</strong> van ons. Wij zijn
            daar niet mee verbonden en niet verantwoordelijk voor diensten die daar worden aangeboden.
          </p>
          <a href="#faq" className="btn-red mt-8 px-8 py-4 text-base">Twijfelt u? Verifieer via de klantenservice</a>
        </div>
      </div>
    </section>
  );
}
