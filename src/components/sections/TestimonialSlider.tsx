import Image from 'next/image';
import { testimonials } from '@/data/content';
import SectionHeader from '@/components/ui/SectionHeader';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-brand-beige px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Testimonials"
          title="Trusted for judgment, reliability, and cultural fluency"
          description="These proof points should support Minakshi's production knowledge and calm partnership, not just generic praise."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.author}
              className={`rounded-3xl p-8 md:p-10 ${
                index === 0
                  ? 'bg-brand-darkTeal text-brand-lightBeige'
                  : 'border border-brand-lightTeal/60 bg-brand-lightBeige text-brand-charcoal'
              }`}
            >
              <p className="text-lg leading-8 md:text-xl">
                “{testimonial.quote}”
              </p>
              <div className="mt-8 flex items-center gap-4">
                {testimonial.image ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-current opacity-80">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      fill
                      className="object-cover object-top"
                      sizes="56px"
                    />
                  </div>
                ) : null}
                <div>
                  <h3 className="font-heading text-2xl">{testimonial.author}</h3>
                  <p className={index === 0 ? 'text-brand-lightBeige/75' : 'text-brand-darkTeal'}>
                    {testimonial.role}
                  </p>
                  {testimonial.context ? (
                    <p className={index === 0 ? 'mt-0.5 text-sm text-brand-lightBeige/65' : 'mt-0.5 text-sm text-brand-charcoal/65'}>
                      {testimonial.context}
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
