import { services } from '@/data/content';
import SectionHeader from '@/components/ui/SectionHeader';

export default function Services() {
  return (
    <section id="services" className="bg-brand-beige px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Services"
          title="Work with Minakshi"
          description="A consultant can be the difference between a whirlwind and an event that feels grounded, thoughtful, and truly yours."
          align="center"
        />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-8 pt-16 transition duration-300 ease-in-out hover:-translate-y-1"
          >
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
              {service.icon}
            </div>
            <h3 className="font-heading text-2xl text-brand-charcoal">
              {service.title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-brand-charcoal/75">
              {service.description}
            </p>
            {service.bestFor ? (
              <p className="mt-6 rounded-full bg-brand-lightTeal/45 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-darkTeal">
                Best for: {service.bestFor}
              </p>
            ) : null}
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
