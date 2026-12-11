# ARC — The Aesthetic Development Academy

**The science of becoming.**

Landing page concept for ARC — an evidence-informed education platform for facial aesthetics,
physique development, nutrition, grooming and the science of physical self-improvement.

> This is a **product concept / landing page demonstration**. No payments, authentication or
> course delivery exist yet. All CTAs scroll to sections or display clearly-labeled demo notes.

## View it

- **Instant preview (no install):** open [`preview.html`](preview.html) in any browser.
- **Run the Next.js app:**
  ```bash
  npm install
  npm run dev        # http://localhost:3000
  ```
- **Deploy:** import this repo at [vercel.com/new](https://vercel.com/new) — Next.js is auto-detected.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · lucide-react · Manrope / Inter / Geist Mono.

## Structure

```
src/
├── app/                  # layout, page (section composition), global styles
├── data/content.ts       # all copy: disciplines, evidence topics, pricing, method
└── components/
    ├── Reveal.tsx        # scroll-reveal animation primitive
    └── sections/         # Nav · Hero · BrandIntro · Curriculum · Method · Evidence
                          # Different · ProductPreview · Pricing · FinalCta · Footer
```

## Design system

| Token | Value | Use |
|---|---|---|
| Obsidian | `#171916` | Text, dark sections, buttons |
| Ivory | `#F4F3EE` | Background |
| Sage | `#A4A58D` | Accents, eyebrows |
| Stone | `#C9BDAA` | Secondary accents |
| Muted grey | `#85867E` | Tertiary text, reference lines |

**Imagery:** figure panels are engraving-style SVG compositions with a film-grain overlay,
designed as drop-in slots for commissioned editorial photography (marble busts, anatomy studies,
skincare still lifes). Swap the `<figure>` contents in `Hero`, `BrandIntro` and `Curriculum`
when licensed photography is available; captions and cropping are already art-directed.

## Editorial standards

- Controversial practices (starvemaxxing, bonesmashing, extreme manipulation) are presented only
  through a scientific, risk-focused lens — as documented hazards, never as methods.
- No testimonials, credentials or transformation claims are fabricated; placeholders are labeled.
