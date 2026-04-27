# High-Fidelity Design Spec

## Frame Set
Create these high-fidelity frames on `03 High-Fidelity Concepts`:

- `Home / Desktop / Hybrid Final`
- `Home / Mobile / Hybrid Final`
- `About / Desktop / Hybrid Final`
- `About / Mobile / Hybrid Final`
- `Contact / Desktop / Hybrid Final`
- `Contact / Mobile / Hybrid Final`
- `Open Graph / Website Preview`

## Art Direction
The final design should feel like an editorial hospitality and wedding consultancy brand. It should be calm and premium, but grounded in real South Asian celebrations.

### Backgrounds
- Use `Brand/Beige` for the page canvas.
- Use `Brand/Light Beige` for cards and content panels.
- Use `Brand/Dark Teal` only for high-emphasis bands and CTAs.
- Use `Brand/Light Teal` as soft panels or section breaks.

### Image Treatment
- Prefer warm, natural event photography.
- Use 4:5 crops for portfolio cards.
- Use 16:9 or 5:3 crops for hero/feature images.
- Avoid circular portrait crops for premium sections; use rectangular editorial crops.
- Add small metadata labels instead of decorative overlays.

### Pattern Treatment
- Use only one subtle pattern system.
- Pattern should be tone-on-tone in light teal, mint, or beige.
- Suggested motifs: soft grid, mandap-inspired linework, textile border, or arch geometry.
- Pattern opacity should feel barely present.

## Home / Desktop / Hybrid Final

### 01 Navigation
- Height: `80px`.
- Background: `Brand/Beige` with subtle bottom border.
- Left: MG logo or `MINAKSHI GUPTA` wordmark.
- Center links: `Portfolio`, `Services`, `Story`, `Contact`.
- Right CTA: `Schedule a Call`.
- Social icons can move into the mobile menu or footer to reduce top-nav clutter.

### 02 Hero
- Frame height: `760-860px`.
- Layout: two-column editorial split.
- Left panel:
  - Eyebrow.
  - Hero headline.
  - Body copy.
  - Two CTAs.
- Right panel:
  - Large event image.
  - Two smaller stacked images if enough strong assets exist.
- Add small metadata: `Hyderabad based · South Asia and international`.

### 03 Proof Strip
- Light beige panel overlapping the bottom of hero or directly below.
- Four proof points with compact labels.
- Use line dividers, not card shadows.

### 04 Portfolio Preview
- Asymmetric grid:
  - One large feature card spanning 6 columns.
  - Four smaller cards spanning 3 columns each.
- Each card includes:
  - Image.
  - Location and event type.
  - Title.
  - Role or contribution.
- Section CTA: `View more moments` if a future portfolio route is planned, otherwise `Discuss your celebration`.

### 05 Consultancy Thesis
- Dark teal or light teal section.
- Left: title and paragraph.
- Right: three principle cards.
- Principles:
  - `Direction before decisions`
  - `The right team, not just more vendors`
  - `Budget clarity with taste intact`

### 06 Services
- Three service cards with icon badges.
- Card style:
  - Light beige background.
  - No heavy shadow.
  - Fine dark teal top rule or small badge.
  - `Best for` footer.

### 07 Process
- Four-step timeline on beige.
- Each step has a number, title, and one sentence:
  - `Discover`: understand event context, constraints, family priorities.
  - `Curate`: identify vendors, creative direction, and support needs.
  - `Align`: bring budget, scope, and decisions into focus.
  - `Oversee`: support execution with calm judgment and trusted eyes.

### 08 Founder Trust
- Split panel.
- Founder image on one side, story excerpt on the other.
- Add proof chips:
  - `25+ years`
  - `Hyderabad`
  - `Planner and vendor network`
  - `Cultural consultancy`
- CTA: `Read Minakshi's Story`.

### 09 Testimonials
- One large quote from Vani Raju.
- One supporting quote from Devika Narain.
- Add relationship labels.
- Use text-first layout if portraits are not available or approved.

### 10 Final CTA
- Dark teal band.
- Large heading: `Start with clarity.`
- Three contact actions:
  - `Schedule a Discovery Call`
  - `WhatsApp`
  - `Instagram`
- Add email as secondary text.

## Home / Mobile / Hybrid Final
- Hero image first, text panel below.
- Use one primary CTA and one text link.
- Portfolio cards stack vertically.
- Proof points become two-column chips.
- Services stack with icon badges above text.
- Final CTA becomes a contact action list.

## About / Desktop / Hybrid Final
- Editorial portrait hero.
- Story text constrained to readable width.
- Timeline milestones in a light teal panel.
- Philosophy cards in three columns.
- Regional scope section with text chips.
- Final CTA repeats contact hierarchy.

## Contact / Desktop / Hybrid Final
- Top section uses text plus contact cards.
- Contact cards:
  - `Discovery Call`
  - `WhatsApp`
  - `Instagram`
  - `Email`
- Calendly embed lives below in a light beige panel.
- Add inquiry prompts as a sidebar.

## Contact / Mobile / Hybrid Final
- Use direct CTA buttons before embedded calendar.
- Calendly can be lower on page to avoid overwhelming first screen.
- Inquiry prompts become a simple checklist.

## Component Definitions

### `Component / Nav / Desktop`
Properties:
- `showSocial`: boolean
- `ctaLabel`: text
- `activePage`: portfolio, services, story, contact

### `Component / Button / Primary`
States:
- Default
- Hover
- Focus
- Disabled

### `Component / Button / Secondary`
States:
- Default
- Hover
- Focus

### `Component / Portfolio Card`
Variants:
- Feature
- Standard
- Compact
- No image

### `Component / Service Card`
Variants:
- Event Consulting
- Creative Team Assembly
- Budget Fluency

### `Component / Testimonial`
Variants:
- Feature quote
- Compact quote
- Quote with portrait
- Quote without portrait

### `Component / Contact Option`
Variants:
- Calendly
- WhatsApp
- Instagram
- Email

## Interaction Notes
- Hero primary CTA scrolls to portfolio preview.
- Secondary CTA goes to `/contact`.
- WhatsApp opens `https://wa.me/919396548547`.
- Instagram opens `https://www.instagram.com/minakshiguptaconsultancy`.
- Calendly remains `https://calendly.com/minakshigupta/discovery-call`.
- Mobile menu should close after link selection.

## Content Notes
- Avoid vague lines like `turning dreams into reality`.
- Use consultancy-specific language: clarity, advocacy, vendor fluency, cultural nuance, budget allocation, production knowledge.
- Keep homepage paragraphs short.
- Put deeper biography on about page.
- Treat testimonials as proof of reliability and judgment, not generic praise.
