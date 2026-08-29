# Emerald Heights — Astro (Optimized) Implementation

This is the **optimized version** of the Emerald Heights Tea Estate website for the
KIU research project *"Impact of Core Web Vitals Optimization on Search Visibility and
User Engagement: A Comparative Architectural Study."*

It is the counterpart to your **Elementor / WordPress baseline**. Both render the same
10 pages with the same design; the difference is the architecture underneath. This
version uses **Astro + Islands Architecture** (Research Objective 3).

---

## How to run it

You need [Node.js](https://nodejs.org) 18 or newer installed. Then, in this folder:

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server -> http://localhost:4321
```

To produce the final static site (this is what you test with Lighthouse / WebPageTest):

```bash
npm run build    # outputs static HTML/CSS/JS into the dist/ folder
npm run preview  # serve the built dist/ folder to preview the production output
```

Point Lighthouse CLI / WebPageTest at the `npm run preview` URL (or deploy the `dist/`
folder to any static host such as Netlify, Vercel, or Cloudflare Pages).

---

## How the folders map to the architecture

```
src/
├── styles/global.css          ← your original CSS, extracted verbatim (design is identical)
├── layouts/BaseLayout.astro    ← <head>, fonts, shared Nav + Footer wrapper
├── components/
│   ├── Nav.astro               ← real <a href> links + CSS-only mobile menu (ZERO JS)
│   ├── Footer.astro            ← static (ZERO JS)
│   └── islands/                ← the ONLY parts that ship JavaScript
│       ├── FaqAccordion.tsx    ← FAQ open/close
│       ├── CategoryFilter.tsx  ← Experiences + Gallery filter buttons
│       ├── Lightbox.tsx        ← gallery lightbox
│       ├── ContactForm.tsx     ← booking form + validation
│       └── Counters.tsx        ← animated stats on the Sustainability page
└── pages/                      ← one file per route (becomes one static .html page)
    ├── index.astro  about.astro  experiences.astro  estates.astro  trails.astro
    ├── gallery.astro  sustainability.astro  faq.astro  blog.astro  contact.astro
```

### What "Islands Architecture" means here (the core of your thesis)

In the **Elementor baseline**, the page builder ships a large JavaScript bundle to every
visitor whether they interact or not, and the original HTML prototype navigated between
pages using a JavaScript `navigate()` function (a single-page-app pattern).

In **this Astro version**:

1. **Every page is pre-rendered to static HTML at build time.** The text, images, and
   layout arrive with no JavaScript needed to display them — this helps **LCP** and **CLS**.
2. **Navigation is plain HTML `<a href>` links to real routes.** The `navigate()` SPA
   function is gone entirely. Each page is a genuine static `.html` file.
3. **JavaScript is only sent for the small interactive "islands"** — and only with a
   `client:*` directive:
   - `client:visible` → the island's JS isn't even downloaded until it scrolls into view
     (FAQ, filters, form, counters).
   - `client:idle` → loads only after the browser is free (lightbox).
   Everything around an island stays static HTML. This is what keeps **INP** low: there is
   far less JavaScript competing for the main thread.

### Measured result of this architecture

After `npm run build`, the JavaScript shipped per page is:

| Page                                   | JavaScript shipped              |
|----------------------------------------|---------------------------------|
| about, blog, estates, trails           | **0 bytes** (no `<script>` tag) |
| index, experiences, faq, sustainability, contact | only that page's island bundle |
| gallery                                | filter island + lightbox island |

Total JavaScript for the whole site is roughly **70–80 KB**, and most of that (the Preact
runtime, ~11 KB) is shared and cached across the pages that need it. The pages with no
interactivity download **no JavaScript at all** — which is the headline contrast against a
monolithic page-builder build.

---

## Notes for the comparison to be fair

- The design, copy, page count, and layout match the baseline, so any CWV difference comes
  from architecture, not content (as your methodology requires).
- Images here are colour-block placeholders, exactly as in your HTML prototype. If you add
  real images later, use Astro's built-in `<Image />` component (from `astro:assets`) in
  **both** the hero and gallery so the LCP element is optimized consistently.
- Run each tool (Lighthouse CLI, WebPageTest) the same number of times on both versions and
  average the results, as stated in your Testing & Evaluation section.

## Tech versions used
- Astro 6
- @astrojs/preact 5 + Preact 10 (the island framework)
