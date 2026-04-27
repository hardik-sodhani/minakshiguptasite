import Link from 'next/link';
import { AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'light';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  href: string;
  variant?: ButtonVariant;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-darkTeal text-white hover:bg-brand-forest focus-visible:outline-brand-forest',
  secondary:
    'border border-brand-darkTeal text-brand-darkTeal hover:bg-brand-lightTeal/30 focus-visible:outline-brand-darkTeal',
  light:
    'bg-brand-lightBeige text-brand-darkTeal hover:bg-white focus-visible:outline-brand-lightBeige',
};

export default function ButtonLink({
  children,
  href,
  variant = 'primary',
  className = '',
  ...props
}: ButtonLinkProps) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4';
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');

  if (isExternal) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
