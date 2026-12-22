import { Check, Trophy } from 'lucide-react';
import { comparison } from '../data/content.js';

function Ours({ v }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {v.check && <Check className="mr-2 h-5 w-5 text-emerald-500" />}
      {v.badge && <span className="rounded bg-amber-400 px-3 py-1.5 text-sm font-bold text-black">{v.badge}</span>}
      {v.gold && !v.after && <span className="text-amber-400">{v.gold}</span>}
      {v.text}
      {v.after && <><span className="text-amber-400">{v.gold}</span> {v.after}</>}
    </span>
  );
}

export default function ComparisonTable() {
  const { columns, rows } = comparison;
  return (
    <section id="compare" className="scroll-mt-24 py-20">
      <div className="container-x">
        <h2 className="section-title">IPTV Provider Vergelijken</h2>
        <p className="section-sub max-w-3xl text-lg text-zinc-400">
          Waarom IPTV kopen bij Omni IPTV? Bekijk hieronder hoe wij ons onderscheiden van andere IPTV aanbieders op het gebied
          van kwaliteit, stabiliteit en klantenservice. De keuze is snel gemaakt.
        </p>
        <div className="mt-16 overflow-x-auto rounded-xl border border-white/15 bg-black pb-8">
          <table className="w-full min-w-[820px] border-collapse text-left text-lg font-semibold">
            <thead>
              <tr>
                <th className="border-b border-r border-white/15 px-8 py-8 text-base font-bold uppercase tracking-wide text-amber-400">Functie</th>
                {columns.map((c, i) => (
                  <th key={c} className={`border-b border-r border-white/15 px-8 py-8 text-xl font-bold uppercase last:border-r-0 ${i === 0 ? 'border-b-amber-400' : ''}`}>
                    <span className="inline-flex items-center gap-4">{c}{i === 0 && <Trophy className="h-6 w-6 text-amber-500" />}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.feature}>
                  <td className="border-b border-r border-white/15 px-8 py-7 font-bold">{r.feature}</td>
                  {r.values.map((v, i) => (
                    <td key={i} className={`border-b border-r border-white/15 px-8 py-7 last:border-r-0 ${i === 0 ? 'bg-[#1c1710]' : ''}`}>
                      {i === 0 ? <Ours v={v} /> : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
