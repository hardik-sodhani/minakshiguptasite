# Implementation Handoff

## Goal
Translate the Figma redesign into the existing Next.js and Tailwind site without unnecessary architectural churn. Keep the current static export model, reuse the current route structure, and add only the components needed for the portfolio-first redesign.

## Current Codebase Map

| Area | Current File | Handoff Notes |
| --- | --- | --- |
| Home route | `src/app/page.tsx` | Replace current section order with portfolio-first flow |
| About route | `src/app/about/page.tsx` | Keep route, redesign structure and content rhythm |
| Contact route | `src/app/contact/page.tsx` | Keep Calendly, add contact option hierarchy |
| Global styles | `src/app/globals.css` | Normalize body background and verify Trajan font files |
| Tailwind theme | `tailwind.config.ts` | Keep current brand colors; add optional spacing/type helpers only if needed |
| Content data | `src/data/content.tsx` | Expand from services/testimonials into portfolio, process, contact options |
| Nav | `src/components/layout/StickyNavBar.tsx` | Simplify top nav, add portfolio anchor, improve mobile menu |
| Hero | `src/components/sections/Hero.tsx` | Replace with portfolio-first editorial hero |
| Services | `src/components/sections/Services.tsx` | Keep service categories, update card hierarchy |
| Testimonials | `src/components/sections/TestimonialSlider.tsx` | Redesign as text-first proof section |
| CTA | `src/components/sections/CTA.tsx` | Convert into multi-channel final CTA |

## Suggested New Components

Create only if the Figma design requires them:

| Component | Path | Responsibility |
| --- | --- | --- |
| `PortfolioPreview` | `src/components/sections/PortfolioPreview.tsx` | Homepage credibility section with portfolio cards |
| `ProofStrip` | `src/components/sections/ProofStrip.tsx` | Compact trust metrics below hero |
| `ConsultancyThesis` | `src/components/sections/ConsultancyThesis.tsx` | Explains why consultancy matters |
| `ProcessTimeline` | `src/components/sections/ProcessTimeline.tsx` | Four-step method |
| `FounderPreview` | `src/components/sections/FounderPreview.tsx` | Short home-page story link |
| `ContactOptions` | `src/components/sections/ContactOptions.tsx` | Calendly, WhatsApp, Instagram, email cards |
| `SectionHeader` | `src/components/ui/SectionHeader.tsx` | Reusable eyebrow/title/body pattern |
| `ButtonLink` | `src/components/ui/ButtonLink.tsx` | Shared primary/secondary CTA styling |
| `PortfolioCard` | `src/components/ui/PortfolioCard.tsx` | Shared portfolio card variants |

## Data Model Proposal
Keep data in `src/data/content.tsx` until the site needs CMS-backed portfolio entries.

```ts
export type PortfolioItem = {
  title: string;
  location: string;
  eventType: string;
  role: string;
  description: string;
  image: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ContactOption = {
  label: string;
  description: string;
  href: string;
  kind: 'calendly' | 'whatsapp' | 'instagram' | 'email';
};
```

## Tailwind Token Mapping

| Figma Token | Existing Tailwind Class |
| --- | --- |
| `Brand/Charcoal` | `text-brand-charcoal`, `bg-brand-charcoal` |
| `Brand/Dark Teal` | `text-brand-darkTeal`, `bg-brand-darkTeal`, `border-brand-darkTeal` |
| `Brand/Light Teal` | `bg-brand-lightTeal` |
| `Brand/Forest` | `text-brand-forest`, `bg-brand-forest` |
| `Brand/Mint` | `bg-brand-mint`, `text-brand-mint` |
| `Brand/Beige` | `bg-brand-beige` |
| `Brand/Light Beige` | `bg-brand-lightBeige` |

## Implementation Order

### Phase 1: Foundations
1. Confirm required assets exist under `public/`.
2. Add missing logo, image, and font files or update references.
3. Normalize `body` background in `src/app/globals.css` so pages do not inherit the default gray gradient.
4. Add shared `SectionHeader` and `ButtonLink` components.

### Phase 2: Homepage
1. Replace current hero with the portfolio-first hero.
2. Add proof strip.
3. Add portfolio preview.
4. Update services section.
5. Add consultancy thesis and process timeline.
6. Add founder preview.
7. Replace testimonial layout.
8. Update final CTA.

### Phase 3: About
1. Rework hero into editorial founder introduction.
2. Add timeline section.
3. Add philosophy cards.
4. Add regional scope chips.
5. Reuse final CTA.

### Phase 4: Contact
1. Add contact option cards above Calendly.
2. Keep Calendly embed.
3. Add inquiry context prompts.
4. Add fallback links for Calendly, WhatsApp, Instagram, and email.

### Phase 5: QA And Polish
1. Check desktop, tablet, and mobile layouts.
2. Verify links:
   - Calendly: `https://calendly.com/minakshigupta/discovery-call`
   - WhatsApp: `https://wa.me/919396548547`
   - Instagram: `https://www.instagram.com/minakshiguptaconsultancy`
   - Email: `mailto:weddingsconsultancy@gmail.com`
3. Run build.
4. Check static export compatibility.
5. Check image alt text.
6. Check keyboard focus states.

## SEO And Metadata Notes
- Move contact metadata from `next/head` toward App Router metadata exports during implementation.
- Add Open Graph image from the Figma `Open Graph / Website Preview` frame.
- Homepage title suggestion: `Minakshi Gupta | Wedding and Event Consultancy`.
- Homepage description suggestion: `Wedding and event consultancy based in Hyderabad, supporting celebrations across South Asia and internationally with vendor fluency, budget clarity, and calm execution guidance.`

## Content Requirements Before Coding
The design can be implemented with placeholders, but final production quality depends on:

- MG logo source files.
- Hero image.
- 8-12 event or portfolio images.
- Founder portrait.
- Testimonial permissions and portrait decisions.
- Trajan Pro webfont files or approved substitute.

## Acceptance Criteria
- The homepage is portfolio-first and communicates event credibility above service details.
- The visual direction uses the existing brand palette without introducing a new brand identity.
- The site makes consultancy value clear within the first two scrolls.
- Contact paths support Calendly, WhatsApp, Instagram, and email.
- The design remains modern, simple, and elegant on mobile.
- The implementation preserves static export compatibility.
