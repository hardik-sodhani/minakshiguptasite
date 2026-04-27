import React from 'react';
import Image from 'next/image';
import {
  ContactOption,
  NavItem,
  PortfolioItem,
  ProcessStep,
  ProofPoint,
  Service,
  Testimonial,
} from '../types';
import { ServiceIcon } from '../components/ui/ServiceIcon';

export const testimonials: Testimonial[] = [
  {
    quote: "Meenakshi is known for her passion, integrity, deep knowledge of production, and exceptional reliability — qualities that are rare and invaluable in this industry. I have no doubt that every event she touches will reflect her signature blend of heart, precision, and style.",
    author: "Vani Raju",
    role: "Client | Hyderabad, Telangana",
    context: "Ammapalli Temple Wedding",
    image: "/images/VaniRaju.png",
  },
  {
    quote: `Working with Minakshi has been nothing short of incredible. Her deep knowledge of the wedding industry, local vendors, and venues has consistently made our work smoother and more efficient. Minakshi doesn't just offer assistance — she becomes an essential partner in the process.`,
    author: "Devika Narain",
    role: "Designer & Vendor",
    context: "Wedding planner collaborator",
    image: "/images/devikanarain.png",
  }
];

export const services: Service[] = [
  {
    icon: (
      <ServiceIcon>
        <Image
          src="/icons/puzzleicon.svg"
          alt="Event Consulting Icon"
          width={96}
          height={96}
        />
      </ServiceIcon>
    ),
    title: "Event Consulting",
    description:
      "Strategic guidance across every stage — from your first unclear questions to execution day. I work alongside you as a strategic partner while you stay in the role of decision-maker.",
    bestFor: "Families before planner selection",
  },
  {
    icon: (
      <ServiceIcon>
        <Image
          src="/icons/creativeicon.svg"
          alt="Creative Team Assembly Icon"
          width={96}
          height={96}
        />
      </ServiceIcon>
    ),
    title: "Creative Team Assembly",
    description:
      "Curating the right vendors and specialists for your vision — not just a list, but a shortlist built around your event, your taste, your location, and your budget.",
    bestFor: "Planners needing local depth",
  },
  {
    icon: (
      <ServiceIcon>
        <Image
          src="/icons/budgeticon.svg"
          alt="Budget Fluency Icon"
          width={96}
          height={96}
        />
      </ServiceIcon>
    ),
    title: "Budget Fluency",
    description:
      "Budget frameworks, payment plans, and spending clarity built around your specific event. Know where to invest, where to simplify, and how every rupee supports the experience.",
    bestFor: "Clients balancing vision and spend",
  },
];

export const proofPoints: ProofPoint[] = [
  { value: '25+', label: 'Years in Indian weddings' },
  { value: 'HYD', label: 'Hyderabad based' },
  { value: 'SA+', label: 'South Asia and international' },
  { value: 'Network', label: 'Vendor and creative team fluency' },
];

export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Temple Wedding Direction',
    location: 'Hyderabad, Telangana',
    eventType: 'Wedding',
    role: 'Cultural and production consultancy',
    description:
      'Guidance across ceremony priorities, trusted local context, and the details that keep a large celebration grounded.',
  },
  {
    title: 'Destination Celebration',
    location: 'South Asia',
    eventType: 'Multi-day wedding',
    role: 'Vendor and creative team alignment',
    description:
      'A framework for bringing planners, families, and specialists into one clear direction before execution begins.',
  },
  {
    title: 'Engagement Experience',
    location: 'India',
    eventType: 'Engagement',
    role: 'Budget and aesthetic guidance',
    description:
      'Support for decisions where guest experience, visual language, and spend need to move together.',
  },
  {
    title: 'Bridal Brand Event',
    location: 'Hyderabad',
    eventType: 'Brand event',
    role: 'Cultural consultancy',
    description:
      'Perspective on regional nuance, hospitality, and presentation for audiences with high expectations.',
  },
  {
    title: 'Behind-the-Scenes Coordination',
    location: 'International',
    eventType: 'Planning support',
    role: 'Trusted advisor',
    description:
      'Calm judgment for families and teams navigating unclear choices, vendor options, and production tradeoffs.',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 'Step 0',
    title: 'Discovery Call',
    description:
      "Let's just talk. Before anything else, we get on a quick 30-minute call to understand your event, share how I might be helpful, and help you decide if a consultant is even needed.",
    bullets: [
      'Understand your event',
      'Share how I might be helpful',
      'Help you decide if a consultant is even needed',
    ],
  },
  {
    step: 'Step 1',
    title: 'Clarity Call',
    subtitle: 'Paid consultation',
    description:
      "An hour-long call where we talk through your vision, stress points, and moving pieces. You'll walk away with a clear direction.",
    bullets: [
      'A clear roadmap of what needs to be done',
      'How to navigate your journey smoothly',
      'Where to begin, and what to park for later',
    ],
  },
  {
    step: 'Step 2',
    title: 'Custom Roadmap',
    description:
      "If we're a good fit, I create a custom roadmap tailored to your event, your timeline, and your bandwidth.",
    bullets: [
      'Roles and responsibilities — who does what, how we communicate',
      'Scope of work — every task and deliverable outlined',
      'Tentative timeline — realistic deadlines based on your event date',
    ],
  },
  {
    step: 'Step 3',
    title: 'We Get to Work',
    subtitle: 'Execution, coordination, and support begin',
    description:
      'We meet as needed, problem-solve fast, and keep decisions moving. You stay in control. I handle the complexity.',
    bullets: [
      'Budget frameworks',
      'Styling boards',
      'Vendor shortlists',
      'Budget and payment plans',
      'Guides and more',
    ],
  },
];

export const contactOptions: ContactOption[] = [
  {
    label: 'Schedule a discovery call',
    description: 'A free 30-minute call. No prep needed — just bring your questions.',
    href: 'https://calendly.com/minakshigupta/discovery-call',
    kind: 'calendly',
  },
  {
    label: 'WhatsApp Minakshi',
    description: 'Best for a quick introduction, referral, or time-sensitive question.',
    href: 'https://wa.me/919396548547',
    kind: 'whatsapp',
  },
  {
    label: 'Follow on Instagram',
    description: 'Best for visual references and a feel for the consultancy lens.',
    href: 'https://www.instagram.com/minakshiguptaconsultancy',
    kind: 'instagram',
  },
  {
    label: 'Email the studio',
    description: 'Best for sharing detailed context, dates, or vendor requirements.',
    href: 'mailto:weddingsconsultancy@gmail.com',
    kind: 'email',
  },
];

export const navigation: NavItem[] = [
  { label: 'Portfolio', href: '/#portfolio' },
  { label: 'Services', href: '/#services' },
  { label: 'Story', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
