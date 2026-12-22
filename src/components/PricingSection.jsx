import PricingCard from './PricingCard.jsx';

export default function PricingSection({ id, title, subtitle, intro, plans, onSelect }) {
  return (
    <section id={id} className="scroll-mt-24 py-20">
      <div className="container-x">
        <h2 className="text-center text-5xl font-bold tracking-tight sm:text-7xl">{title}</h2>
        <h3 className="font-display mt-8 text-center text-2xl font-bold sm:text-4xl">{subtitle}</h3>
        <p className="font-display mt-8 text-center font-bold">
          <span className="text-yellow-300">★★★★★</span> (Nog geen klantbeoordelingen, wees de eerste)
        </p>
        <p className="mx-auto mt-8 max-w-6xl text-center text-lg leading-relaxed text-zinc-300">{intro}</p>
        <div className="mt-24 grid gap-8 md:grid-cols-3 md:gap-5">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onSelect={() => onSelect({ plan, price: plan.price, screens: 1 })} />
          ))}
        </div>
      </div>
    </section>
  );
}
