import Image from 'next/image';
import CTA from '@/components/sections/CTA';
import ButtonLink from '@/components/ui/ButtonLink';
import SectionHeader from '@/components/ui/SectionHeader';

const milestones = [
  {
    year: '2000',
    title: 'Floral and decor roots',
    description:
      'Co-founded Little Gestures, beginning with floral design and growing into event decor and execution.',
  },
  {
    year: '25+ years',
    title: 'Indian wedding industry fluency',
    description:
      'Built experience across aesthetics, family priorities, cultural nuance, teams, and production decisions.',
  },
  {
    year: '2020+',
    title: 'Consultancy focus',
    description:
      'Shifted toward advisory work for families, planners, and brands that need clarity before and during execution.',
  },
];

const principles = [
  'Cultural nuance',
  'Production reliability',
  'Calm decision-making',
];

const regions = ['Hyderabad', 'Bangalore roots', 'South Asia', 'International'];

export default function AboutPage() {
  return (
    <main className="bg-brand-beige pt-24 text-brand-charcoal">
      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/aboutMeHero.png"
              alt="Minakshi Gupta"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-darkTeal">
              Meet Minakshi
            </p>
            <h1 className="mt-5 font-heading text-5xl leading-tight text-brand-darkTeal md:text-7xl">
              Experience that brings calm before the planning begins.
            </h1>
            <p className="mt-7 text-lg leading-8 text-brand-charcoal/80">
              After twenty-five years of working with families on their most
              precious celebrations, Minakshi saw a gap before execution begins:
              families need someone to guide them and bring clear direction to
              what can feel overwhelming.
            </p>
            <ButtonLink href="/contact" className="mt-9">
              Start a Conversation
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-brand-lightBeige px-5 py-20 md:px-8">
        <div className="mx-auto max-w-4xl space-y-7 text-lg leading-9 text-brand-charcoal/80">
          <p>
            Minakshi is originally from Bangalore and now lives in Hyderabad,
            where she has grown alongside the evolving Indian wedding industry.
            Her work began in floral design and decor, then expanded into
            execution, production, and cultural consultancy.
          </p>
          <p>
            Over the years, she has collaborated with planners, brands, vendors,
            and families while building a role that often sits quietly behind
            the scenes: helping people make better decisions before the event
            becomes too complex to change.
          </p>
          <p>
            Since 2020, her consultancy work has supported families and brands
            through wedding, bridal, and cultural moments where aesthetics,
            budgets, hospitality, and tradition need to move together.
          </p>
        </div>
      </section>

      <section className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Milestones"
            title="A career shaped by celebrations, teams, and trust"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {milestones.map((milestone) => (
              <article
                key={milestone.title}
                className="rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-8"
              >
                <p className="font-heading text-sm uppercase tracking-[0.2em] text-brand-darkTeal">
                  {milestone.year}
                </p>
                <h2 className="mt-6 font-heading text-2xl text-brand-charcoal">
                  {milestone.title}
                </h2>
                <p className="mt-4 text-sm leading-6 text-brand-charcoal/75">
                  {milestone.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-lightTeal/45 px-5 py-24 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="Philosophy"
            title="Guidance that respects the family, the culture, and the production."
            description="The work is not about adding more noise. It is about knowing which decisions matter, who should be in the room, and where clarity will protect the celebration."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle}
                className="rounded-3xl bg-brand-lightBeige p-7 font-heading text-2xl text-brand-darkTeal"
              >
                {principle}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-heading text-xs uppercase tracking-[0.24em] text-brand-darkTeal">
            Scope
          </p>
          <h2 className="mt-5 font-heading text-4xl text-brand-charcoal">
            Hyderabad rooted, South Asia fluent, internationally minded.
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {regions.map((region) => (
              <span
                key={region}
                className="rounded-full border border-brand-lightTeal px-5 py-2 text-brand-darkTeal"
              >
                {region}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
