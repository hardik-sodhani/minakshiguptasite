import { proofPoints } from '@/data/content';

export default function ProofStrip() {
  return (
    <section className="relative z-10 bg-brand-beige px-5 md:px-8">
      <div className="mx-auto -mt-10 grid max-w-6xl gap-4 rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-6 md:grid-cols-4 md:p-8">
        {proofPoints.map((point) => (
          <div key={point.label} className="border-brand-lightTeal/60 md:border-r md:last:border-r-0 md:pr-6">
            <p className="font-heading text-2xl text-brand-darkTeal md:text-3xl">
              {point.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-brand-charcoal/75">
              {point.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
