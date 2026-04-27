import { contactOptions } from '@/data/content';

export default function ContactOptions() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {contactOptions.map((option) => (
        <a
          key={option.kind}
          href={option.href}
          target={option.href.startsWith('http') ? '_blank' : undefined}
          rel={option.href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-6 transition hover:-translate-y-1 hover:border-brand-darkTeal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-darkTeal"
        >
          <p className="font-heading text-2xl text-brand-darkTeal">
            {option.label}
          </p>
          <p className="mt-3 text-sm leading-6 text-brand-charcoal/75">
            {option.description}
          </p>
        </a>
      ))}
    </div>
  );
}
