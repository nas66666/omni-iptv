import AssetImage from './AssetImage.jsx';

export default function Hero() {
  return (
    <section id="top" className="relative -mt-20 flex min-h-[720px] items-end overflow-hidden pb-24 pt-40 lg:min-h-[860px]">
      <div className="absolute inset-0 bg-ink-900">
        <AssetImage name="hero-showcase" eager />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-ink-950/30" />
      <div className="container-x relative text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight drop-shadow-lg sm:text-5xl lg:text-6xl">
          IPTV Kopen bij de beste IPTV aanbieders Nederland
        </h1>
        <p className="mx-auto mt-6 max-w-5xl text-base font-bold drop-shadow sm:text-xl">
          Wij zijn een van de snelstgroeiende IPTV aanbieders in Nederland. Met onze service is IPTV kopen eenvoudig: u krijgt
          toegang tot duizenden kanalen van over de hele wereld, inclusief duizenden films en series. <span className="text-sm">NL BE EU</span>
        </p>
        <div className="mx-auto mt-8 h-14 w-[182px] sm:h-16 sm:w-[208px]">
          <AssetImage name="google-rating" fit="contain" eager />
        </div>
        <div className="mt-8">
          <a href="#pricing" className="btn-red btn-ring px-8 py-4 text-lg">Rond uw bestelling af</a>
        </div>
      </div>
    </section>
  );
}
