import Icon from './Icon.jsx';

export default function PricingCard({ plan, onSelect }) {
  const hot = plan.highlighted;
  return (
    <div
      className={`flex flex-col items-center rounded-xl px-8 pb-14 pt-14 text-center transition hover:-translate-y-1 ${
        hot
          ? 'border-2 border-[#2a2f3a] bg-[#f0233c] text-white shadow-[0_0_14px_rgba(255,255,255,0.25)]'
          : 'bg-[#f7f7f7] text-zinc-900 shadow-[0_0_18px_rgba(255,255,255,0.35)]'
      }`}
    >
      <p className={`font-display text-2xl font-bold ${hot ? 'text-white' : 'text-[#f0233c]'}`}>{plan.tier}</p>
      <p className="mt-2 text-2xl font-bold">{plan.duration}</p>
      <p className={`mt-4 font-display text-7xl font-bold ${hot ? 'text-white' : 'text-[#f0233c]'}`}>€{plan.price}</p>
      {plan.bonus && <p className="mt-4 font-bold">{plan.bonus}</p>}
      <ul className="mt-6 w-full max-w-xs space-y-4 text-left text-xl">
        {plan.features.map((f) => (
          <li key={f.text} className="flex items-center gap-5">
            <Icon name={f.icon} className={`h-8 w-8 shrink-0 ${hot ? 'text-white' : 'text-[#f0233c]'}`} strokeWidth={1.8} />
            <span className={hot ? 'text-white' : 'text-zinc-500'}>{f.text}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={onSelect}
        className={`mt-8 cursor-pointer rounded-xl px-8 py-4 text-xl transition ${
          hot ? 'bg-white text-[#f0233c] hover:bg-zinc-100' : 'bg-[#f0233c] text-white hover:bg-brand-700'
        }`}
      >
        koop nu
      </button>
    </div>
  );
}
