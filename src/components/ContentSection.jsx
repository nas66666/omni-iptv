import { Check, Lightbulb } from 'lucide-react';

// One text section of an article or info page: { h, p: [..], list?: [..], steps?: [..], tip? }.
export const anchor = (i) => `sectie-${i + 1}`;

export default function ContentSection({ s, i }) {
  return (
    <section id={anchor(i)} className="scroll-mt-28">
      <h2 className="mt-12 text-2xl font-bold sm:text-3xl">{s.h}</h2>
      {s.p?.map((p, k) => <p key={k} className="mt-4 text-lg leading-relaxed text-zinc-300">{p}</p>)}
      {s.list && (
        <ul className="mt-5 space-y-3">
          {s.list.map((li) => (
            <li key={li} className="flex gap-3 text-lg leading-relaxed text-zinc-300">
              <Check className="mt-1.5 h-5 w-5 shrink-0 text-brand-500" />
              <span>{li}</span>
            </li>
          ))}
        </ul>
      )}
      {s.steps && (
        <ol className="mt-5 space-y-4">
          {s.steps.map((st, k) => (
            <li key={st} className="flex gap-4 text-lg leading-relaxed text-zinc-300">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500 text-sm font-bold text-white">{k + 1}</span>
              <span className="pt-0.5">{st}</span>
            </li>
          ))}
        </ol>
      )}
      {s.tip && (
        <div className="mt-6 flex gap-3 rounded-lg border-l-4 border-brand-500 bg-ink-800 p-5">
          <Lightbulb className="h-6 w-6 shrink-0 text-amber-400" />
          <p className="leading-relaxed text-zinc-200"><strong className="text-white">Tip:</strong> {s.tip}</p>
        </div>
      )}
    </section>
  );
}
