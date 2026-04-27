import Image from 'next/image';
import ButtonLink from '../ui/ButtonLink';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-beige px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-darkTeal">
            Hyderabad · South Asia · International
          </p>
          <h1 className="mt-6 max-w-3xl font-heading text-5xl leading-[1.05] text-brand-darkTeal md:text-7xl">
            Calm direction for celebrations of scale and meaning.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-brand-charcoal/80">
            Wedding and event consultancy for families, planners, and brands who
            need clear decisions, trusted teams, and thoughtful execution.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/#portfolio">Explore the Portfolio</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Schedule a Discovery Call
            </ButtonLink>
          </div>
        </div>

        <div className="relative min-h-[580px]">
          <div className="relative h-full overflow-hidden rounded-[2rem] min-h-[580px]">
            <Image
              src="/images/minakshi-hero.jpg"
              alt="Minakshi Gupta — wedding and event consultant"
              fill
              priority
              className="object-cover object-[center_20%]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 to-transparent" />
          </div>
          <div className="absolute bottom-8 left-6 right-6 rounded-2xl bg-brand-darkTeal/95 px-6 py-5 text-brand-lightBeige backdrop-blur-sm">
            <p className="font-heading text-sm uppercase tracking-[0.2em] text-brand-mint">
              Hyderabad based
            </p>
            <p className="mt-2 text-sm leading-6">
              25+ years in Indian weddings. Trusted by families, planners,
              and brands across South Asia and internationally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
