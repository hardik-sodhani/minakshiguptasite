# Figma Foundation

## File Name
`MG Wedding Consultancy Website Redesign`

## Figma Pages
Create these pages in order:

1. `00 Brand Inventory`
2. `01 Moodboards`
3. `02 Wireframes`
4. `03 High-Fidelity Concepts`
5. `04 Components`
6. `05 Implementation Handoff`

## Frame System
Use these frame sizes for the design system and page mockups:

| Frame | Size | Use |
| --- | --- | --- |
| Desktop | `1440 x variable` | Primary high-fidelity design |
| Laptop | `1280 x variable` | Responsive check |
| Tablet | `768 x variable` | Navigation and grid check |
| Mobile | `390 x variable` | Primary mobile design |
| Social preview | `1200 x 630` | Open Graph image |

## Color Styles
Create Figma color styles with this naming convention:

| Figma Style | Hex | Tailwind Source |
| --- | --- | --- |
| `Brand/Charcoal` | `#3F4B51` | `brand.charcoal` |
| `Brand/Dark Teal` | `#356C75` | `brand.darkTeal` |
| `Brand/Light Teal` | `#ADC3BC` | `brand.lightTeal` |
| `Brand/Forest` | `#3E6E5C` | `brand.forest` |
| `Brand/Mint` | `#C9D8AC` | `brand.mint` |
| `Brand/Beige` | `#F8F6EB` | `brand.beige` |
| `Brand/Light Beige` | `#FFFDF4` | `brand.lightBeige` |
| `Brand/Warm Canvas` | `#FDFBF7` | `--background` |
| `Utility/White` | `#FFFFFF` | CTA contrast |
| `Utility/Black Overlay 40` | `rgba(0,0,0,0.40)` | Hero overlay |

## Typography Styles
Use Inter for clarity and Trajan Pro for restrained elegance.

| Style | Font | Desktop | Mobile | Use |
| --- | --- | --- | --- | --- |
| `Display/Hero` | Trajan Pro | 64 / 1.05 | 40 / 1.1 | Homepage hero headline |
| `Display/Page Title` | Trajan Pro | 56 / 1.1 | 36 / 1.15 | About/contact page titles |
| `Display/Section` | Trajan Pro | 36 / 1.15 | 28 / 1.2 | Section headings |
| `Display/Eyebrow` | Trajan Pro | 14 / 1.4 / +0.16em | 12 / 1.4 / +0.14em | Labels |
| `Body/Large` | Inter | 20 / 1.6 | 18 / 1.55 | Intro copy |
| `Body/Base` | Inter | 16 / 1.65 | 16 / 1.6 | Paragraphs |
| `Body/Small` | Inter | 14 / 1.55 | 14 / 1.5 | Captions and metadata |
| `Button/Label` | Inter Semibold | 14 / 1 | 14 / 1 | CTAs |

## Spacing And Layout Tokens
Map Figma spacing to Tailwind-friendly increments:

| Token | Value | Use |
| --- | --- | --- |
| `Space/2` | 8 | Tight label gaps |
| `Space/3` | 12 | Inline controls |
| `Space/4` | 16 | Card interiors, mobile gutters |
| `Space/6` | 24 | Component spacing |
| `Space/8` | 32 | Card and section internals |
| `Space/12` | 48 | Section group gaps |
| `Space/16` | 64 | Desktop section padding |
| `Space/24` | 96 | Major desktop section rhythm |

## Grid Rules
- Desktop content max width: `1200px`.
- Editorial hero content width: `520-620px`.
- Portfolio grid: 12 columns on desktop, 2 columns on tablet, 1 column on mobile.
- Mobile page gutters: `24px`.
- Desktop page gutters: `64px`, with centered max-width wrappers.

## Base Components
Create these components on `04 Components`.

### `Button / Primary`
- Background: `Brand/Dark Teal`
- Text: `Utility/White`
- Border radius: `999px`
- Padding: `16px 24px`
- Hover annotation: darken or use `Brand/Forest`
- Use for `Schedule a Discovery Call`

### `Button / Secondary`
- Background: transparent
- Border: `1px Brand/Dark Teal`
- Text: `Brand/Dark Teal`
- Border radius: `999px`
- Use for `View Services`, `Explore Portfolio`, `WhatsApp`

### `Section Header`
- Eyebrow, title, supporting copy.
- Eyebrow uses Trajan with wide letter spacing.
- Body copy uses Inter and should not exceed `720px`.

### `Portfolio Card`
- Image area with 4:5 or 3:4 crop.
- Small metadata row: location, event type, scope.
- Short title.
- Optional one-sentence context.

### `Service Card`
- Icon badge.
- Service title.
- Outcome-led description.
- Optional `Best for` label.

### `Testimonial Card`
- Quote.
- Person.
- Relationship: client, planner, vendor, collaborator.
- Optional portrait only when image quality and permissions are strong.

### `Contact Option`
- Channel label.
- Response expectation.
- CTA target: Calendly, WhatsApp, Instagram, or email.

## Accessibility Notes
- Keep body text on beige or light beige in charcoal.
- Avoid long white text on photo overlays.
- Use overlays only when contrast is confirmed.
- Ensure every CTA has a visible focus state.
- Do not use color alone to distinguish selected states in components.

## Figma Naming Rules
- Frames: `Home / Desktop / Quiet Luxury`, `Home / Mobile / Hybrid Final`.
- Components: `Component / Button / Primary`, `Component / Portfolio Card / Default`.
- Tokens: `Brand/Dark Teal`, not `darkTeal`.
- Sections: prefix with numbers, for example `01 Hero`, `02 Portfolio Proof`.
