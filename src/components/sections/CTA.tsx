import { contactOptions } from '@/data/content';
import ButtonLink from '@/components/ui/ButtonLink';

export default function CTA() {
  return (
    <section className="bg-brand-beige px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-darkTeal text-brand-lightBeige">
        <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-[0.95fr_1.05fr] lg:p-16">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-mint">
              Contact
            </p>
            <h2 className="mt-5 font-heading text-4xl leading-tight md:text-6xl">
              Start with clarity.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-brand-lightBeige/80 md:text-lg">
              Whether you are just beginning or already deep in the planning
              process, share where you are. Minakshi will help identify the
              right next step.
            </p>
            <ButtonLink href="/contact" variant="light" className="mt-9">
              Schedule a Discovery Call
            </ButtonLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {contactOptions.map((option) => (
              <a
                key={option.kind}
                href={option.href}
                target={option.href.startsWith('http') ? '_blank' : undefined}
                rel={option.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-3xl border border-brand-lightBeige/20 bg-brand-lightBeige/10 p-6 transition hover:bg-brand-lightBeige/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-lightBeige"
              >
                <h3 className="font-heading text-2xl">{option.label}</h3>
                <p className="mt-3 text-sm leading-6 text-brand-lightBeige/70">
                  {option.description}
                </p>
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-brand-lightBeige/15 px-8 py-5 text-sm text-brand-lightBeige/70 md:px-16">
          Email: weddingsconsultancy@gmail.com · WhatsApp: +91 93965 48547
        </div>
      </div>
    </section>
  );
}
