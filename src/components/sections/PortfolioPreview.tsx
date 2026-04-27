import { portfolioItems } from '@/data/content';
import ButtonLink from '@/components/ui/ButtonLink';
import PortfolioCard from '@/components/ui/PortfolioCard';
import SectionHeader from '@/components/ui/SectionHeader';

export default function PortfolioPreview() {
  const [feature, ...items] = portfolioItems;

  return (
    <section id="portfolio" className="bg-brand-beige px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Portfolio"
            title="A considered eye for every celebration"
            description="The final photography will carry this section. For now, each card defines the kind of proof the site should lead with: event context, location, and Minakshi's role."
          />
          <ButtonLink href="/contact" variant="secondary" className="md:mb-1">
            Discuss your celebration
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {feature ? <PortfolioCard item={feature} variant="feature" /> : null}
          {items.map((item) => (
            <PortfolioCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
