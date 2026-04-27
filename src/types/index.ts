import { ReactNode } from 'react';

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  context?: string;
  image?: string;
}

export interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  bestFor?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface PortfolioItem {
  title: string;
  location: string;
  eventType: string;
  role: string;
  description: string;
  image?: string;
}

export interface ProofPoint {
  value: string;
  label: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle?: string;
  description: string;
  bullets?: string[];
}

export interface ContactOption {
  label: string;
  description: string;
  href: string;
  kind: 'calendly' | 'whatsapp' | 'instagram' | 'email';
}