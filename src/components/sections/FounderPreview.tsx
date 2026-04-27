import Image from 'next/image';
import ButtonLink from '@/components/ui/ButtonLink';

const proofChips = [
  '25+ years',
  'Hyderabad',
  'Planner and vendor network',
  'Cultural consultancy',
];

export default function FounderPreview() {
  return (
    <section className="bg-brand-lightTeal/45 px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-brand-lightBeige lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[420px] overflow-hidden">
          <Image
            src="/images/minakshi-at-work.png"
            alt="Minakshi Gupta in conversation with a client"
            fill
            className="object-cover object-[44%_68%]"
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </div>
        <div className="p-8 md:p-14">
          <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-darkTeal">
            Founder story
          </p>
          <h2 className="mt-5 font-heading text-4xl leading-tight text-brand-charcoal md:text-5xl">
            Experience that brings calm to the earliest decisions.
          </h2>
          <p className="mt-6 text-base leading-8 text-brand-charcoal/80 md:text-lg">
            With roots in floral, decor, production, and cultural consultancy,
            Minakshi works as a trusted advocate before and alongside the
            planning process.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {proofChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-brand-lightTeal px-4 py-2 text-sm text-brand-darkTeal"
              >
                {chip}
              </span>
            ))}
          </div>
          <ButtonLink href="/about" variant="secondary" className="mt-9">
            Read Minakshi&apos;s Story
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
