import { Metadata } from 'next';
import Script from 'next/script';
import ContactOptions from '@/components/sections/ContactOptions';
import SectionHeader from '@/components/ui/SectionHeader';

export const metadata: Metadata = {
  title: 'Contact | Minakshi Gupta',
  description:
    'Contact Minakshi Gupta for wedding and event consultancy. Schedule a discovery call, start a WhatsApp conversation, or share details by email.',
};

const inquiryPrompts = [
  'Event type',
  'Location',
  'Approximate guest count',
  'Planning stage',
  'What feels unclear right now',
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-brand-beige px-5 pb-20 pt-32 md:px-8">
      <section className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Contact"
          title="Begin with a conversation"
          description="Tell us where you are in the planning journey. Minakshi will help identify the right next step, whether that is a discovery call, a quick WhatsApp note, or a more detailed email."
          align="center"
        />

        <div className="mt-12">
          <ContactOptions />
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-8">
            <p className="font-heading text-2xl text-brand-darkTeal">
              No prep needed
            </p>
            <p className="mt-4 text-sm leading-6 text-brand-charcoal/75">
              Just bring your questions. If it helps to think ahead, here are
              the things we often talk through in a first conversation.
            </p>
            <ul className="mt-8 space-y-4">
              {inquiryPrompts.map((prompt) => (
                <li key={prompt} className="flex gap-3 text-sm text-brand-charcoal">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-darkTeal" />
                  <span>{prompt}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://calendly.com/minakshigupta/discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex text-sm font-semibold text-brand-darkTeal underline underline-offset-4"
            >
              Open Calendly in a new tab
            </a>
          </aside>

          <div className="rounded-3xl border border-brand-lightTeal/60 bg-brand-lightBeige p-4 md:p-6">
            <div
              className="calendly-inline-widget"
              data-url="https://calendly.com/minakshigupta/discovery-call"
              data-layout="2_column"
              style={{ minWidth: 320, height: 700 }}
            ></div>
          </div>
        </div>
      </section>
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
    </main>
  );
} 