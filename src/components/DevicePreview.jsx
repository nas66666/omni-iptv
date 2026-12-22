import AssetImage from './AssetImage.jsx';

export default function DevicePreview() {
  return (
    <section className="py-16">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="aspect-[1280/795] w-full">
          <AssetImage name="tv-showcase" fit="contain" />
        </div>
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">Welke tv-zenders vind je met IPTV in Nederland?</h2>
          <p className="mt-6 text-lg leading-relaxed text-zinc-300">
            Wilt u IPTV kopen? Krijg direct toegang tot meer dan 17.000 live tv-kanalen wereldwijd, 50.000+ films en series on
            demand en een complete EPG-gids, op al uw favoriete apparaten. Bestel vandaag en kijk binnen het uur naar uw eerste zender.
          </p>
          <a href="#pricing" className="btn-red btn-ring mt-8 px-8 py-3.5 text-lg">Een bestelling plaatsen</a>
        </div>
      </div>
    </section>
  );
}
