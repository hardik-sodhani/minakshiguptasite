import { PortfolioItem } from '@/types';

interface PortfolioCardProps {
  item: PortfolioItem;
  variant?: 'feature' | 'standard';
}

export default function PortfolioCard({
  item,
  variant = 'standard',
}: PortfolioCardProps) {
  const isFeature = variant === 'feature';

  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-brand-lightTeal/50 bg-brand-lightBeige ${
        isFeature ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className={`flex items-center justify-center bg-brand-lightTeal/70 text-center ${
          isFeature ? 'min-h-[360px]' : 'min-h-[260px]'
        }`}
      >
        <div className="px-8">
          <p className="font-heading text-xs uppercase tracking-[0.22em] text-brand-darkTeal">
            Image Placeholder
          </p>
          <p className="mt-3 text-sm leading-6 text-brand-charcoal/70">
            Replace with approved event photography.
          </p>
        </div>
      </div>
      <div className="p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.18em] text-brand-darkTeal">
          {item.location} · {item.eventType}
        </p>
        <h3 className="mt-3 font-heading text-2xl text-brand-charcoal">
          {item.title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-brand-forest">
          {item.role}
        </p>
        <p className="mt-4 text-sm leading-6 text-brand-charcoal/75">
          {item.description}
        </p>
      </div>
    </article>
  );
}
