const principles = [
  {
    title: 'Direction before decisions',
    description:
      'Clarify the vision and non-negotiables before timelines, vendors, and budgets start moving.',
  },
  {
    title: 'The right team, not just more vendors',
    description:
      'Bring together specialists who fit the family, the event, and the cultural context.',
  },
  {
    title: 'Budget clarity with taste intact',
    description:
      'Understand where to invest, where to simplify, and how every rupee supports the experience.',
  },
];

export default function ConsultancyThesis() {
  return (
    <section className="bg-brand-darkTeal px-5 py-24 text-brand-lightBeige md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-mint">
            Consultancy thesis
          </p>
          <h2 className="mt-5 font-heading text-4xl leading-tight md:text-5xl">
            Before the plans become timelines, the right guidance protects the
            vision.
          </h2>
          <p className="mt-6 text-lg leading-8 text-brand-lightBeige/80">
            Minakshi brings production knowledge, cultural fluency, and a
            trusted creative network to help every decision feel considered.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-1">
          {principles.map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-brand-lightBeige/20 bg-brand-lightBeige/10 p-6"
            >
              <h3 className="font-heading text-2xl">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-brand-lightBeige/75">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
