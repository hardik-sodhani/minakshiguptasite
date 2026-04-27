# Asset Inventory

## Purpose
This inventory defines the starting point for a Figma-first redesign of the Minakshi Gupta wedding and event consultancy website. It separates confirmed repository assets from assets referenced by the app but not currently present in the checked-in `public/` tree.

## Confirmed Brand System
The current site already has a cohesive soft-premium palette. Keep this palette as the base for Figma styles.

| Token | Hex | Use |
| --- | --- | --- |
| Charcoal | `#3F4B51` | Primary text, navigation, quiet editorial accents |
| Dark Teal | `#356C75` | Primary CTAs, active states, strong section anchors |
| Light Teal | `#ADC3BC` | Soft backgrounds, dividers, secondary panels |
| Forest | `#3E6E5C` | Headings, trust markers, mature accent color |
| Mint | `#C9D8AC` | Hover states, highlights, gentle regional warmth |
| Beige | `#F8F6EB` | Main page background |
| Light Beige | `#FFFDF4` | Cards, content panels, photo mats |
| Warm Off-White | `#FDFBF7` | Alternative page canvas from globals |

Source files:
- `tailwind.config.ts`
- `src/app/globals.css`

## Confirmed Typography
- Body: Inter via `next/font/google` in `src/app/layout.tsx`.
- Display: Trajan Pro referenced in `src/app/globals.css`.
- Figma setup: create text styles for Inter and Trajan Pro, but treat Trajan as a dependency to verify because the referenced font files are not present in the scanned repository.

Referenced font files:
- `/fonts/TrajanPro-Regular.woff2`
- `/fonts/TrajanPro-Regular.woff`

## Confirmed Assets In Repository
These files are present under `public/`.

| Asset | Path | Notes |
| --- | --- | --- |
| Budget icon | `public/icons/budgeticon.svg` | Teal and light beige circular service icon |
| Creative icon | `public/icons/creativeicon.svg` | Teal and light beige circular service icon |
| Vercel mark | `public/vercel.svg` | Default asset, not part of brand system |
| Netlify CMS config | `public/admin/config.yml` | Admin tooling, not visual brand |
| Netlify CMS shell | `public/admin/index.html` | Admin tooling, not visual brand |

## Referenced But Missing From Repository Scan
These assets are referenced by the app and should be collected before final Figma polish or implementation.

| Referenced Asset | Used In | Design Need |
| --- | --- | --- |
| `/icons/mglogo.png` | `src/components/sections/CTA.tsx`, `src/components/layout/HeroSplashStickyNav.tsx` | Primary brand mark |
| `/icons/mglogocropped.png` | `src/app/layout.tsx`, `src/components/layout/Header.tsx` | Favicon and compact logo |
| `/icons/puzzleicon.svg` | `src/data/content.tsx` | Missing third service icon |
| `/images/minakshi-hero.jpg` | `src/components/sections/Hero.tsx` | Homepage hero |
| `/images/aboutMeHero.png` | `src/app/about/page.tsx` | Founder/about hero |
| `/images/VaniRaju.png` | `src/components/sections/TestimonialSlider.tsx` | Testimonial portrait |
| `/images/devikanarain.png` | `src/components/sections/TestimonialSlider.tsx` | Testimonial portrait |
| `/fonts/TrajanPro-Regular.woff2` | `src/app/globals.css` | Display typography |
| `/fonts/TrajanPro-Regular.woff` | `src/app/globals.css` | Display typography fallback |

## Figma Asset Board Checklist
Create a Figma page named `00 Brand Inventory` with these sections:

1. Logo lockups
   - Full MG logo on beige, light beige, dark teal, and white.
   - Cropped/favicon mark at 16, 32, 64, and 128 px.
   - Clear-space guide equal to the height of the `M` or closest visual unit.

2. Color styles
   - Add every confirmed token above.
   - Add contrast notes for text usage.
   - Use dark teal and forest as primary action and authority colors.

3. Typography styles
   - Display: Trajan Pro for page titles and elegant section labels.
   - Body: Inter for readability and conversion copy.
   - Avoid overusing Trajan for long paragraphs.

4. Icon style
   - Circular teal badge.
   - Light beige interior illustration.
   - Stroke and fill should feel hand-finished but not ornate.

5. Photography library
   - Founder portraits.
   - Event atmosphere.
   - Ceremony details.
   - Hospitality and table settings.
   - Behind-the-scenes/vendor coordination.

## Asset Gaps To Resolve Before High Fidelity
- Confirm the source logo files and preferred logo lockup.
- Add or locate the missing image and font files referenced by the site.
- Gather at least 8-12 strong event photographs for a portfolio-first homepage.
- Gather 2-4 founder or working-process images for about and trust sections.
- Gather permission-approved testimonial portraits or replace portrait-led testimonials with text-only cards.
- Decide whether the default Vercel asset should be removed from production assets during implementation.
