import { processSteps } from '@/data/content';
import ButtonLink from '@/components/ui/ButtonLink';
import SectionHeader from '@/components/ui/SectionHeader';

export default function ProcessTimeline() {
  return (
    <section className="bg-brand-beige px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="How we work together"
            title="What working together actually looks like"
            description="All of this begins with a conversation. No prep needed — just bring your questions."
          />
          <ButtonLink href="/contact" variant="secondary" className="md:mb-1 shrink-0">
            Book a discovery call
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <article
              key={step.step}
              className="flex flex-col rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-7"
            >
              <div className="flex items-baseline gap-3">
                <p className="font-heading text-xs uppercase tracking-[0.22em] text-brand-darkTeal">
                  {step.step}
                </p>
                {step.subtitle ? (
                  <p className="text-xs italic text-brand-charcoal/60">{step.subtitle}</p>
                ) : null}
              </div>

              <h3 className="mt-5 font-heading text-2xl text-brand-charcoal">{step.title}</h3>

              <p className="mt-4 text-sm leading-6 text-brand-charcoal/75">{step.description}</p>

              {step.bullets && step.bullets.length > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {step.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm text-brand-charcoal/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-darkTeal" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-brand-charcoal/60">
          Discovery calls are free and have no obligation.
        </p>
      </div>
    </section>
  );
}
