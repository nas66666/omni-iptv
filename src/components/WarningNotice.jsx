import { TriangleAlert } from 'lucide-react';

export default function WarningNotice() {
  return (
    <section className="py-16">
      <div className="container-x">
        <div className="flex flex-col items-start gap-8 rounded-l-xl border-l-4 border-brand-500 py-16 pl-8 sm:flex-row sm:items-center sm:pl-[10%]">
          <TriangleAlert className="h-12 w-12 shrink-0 fill-brand-500 text-ink-950" strokeWidth={1.5} />
          <p className="max-w-5xl text-lg leading-relaxed text-zinc-300">
            <strong className="block text-white">Kies een IPTV aanbieder die blijft bestaan.</strong>
            Goedkope aanbieders komen en gaan, en als ze verdwijnen, verdwijnen uw resterende maanden mee. Lees wat u kunt doen{' '}
            <a href="/blog/iptv-storing" className="text-blue-500 underline hover:text-blue-400">als uw huidige aanbieder plotseling stopt</a>,
            en waarom het de moeite waard is om nu al voor een stabiele partij te kiezen.
          </p>
        </div>
      </div>
    </section>
  );
}
