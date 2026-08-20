# Treact — Module 3 Final Project

A responsive clone of the [Module 3 example website](https://module-2-fp-example-website.vercel.app/),
built for the Front End Simplified **Build and Apply** module.

Built with semantic HTML, CSS Flexbox, and a small amount of vanilla JavaScript — no frameworks, no build step.

## Approach

Developed **desktop first**, then made responsive with four breakpoints, matching the order taught in the module:

| Breakpoint | What changes |
|---|---|
| `1280px` | Type scales down, hero image caps at 512px, testimonial columns re-split |
| `1024px` | Nav collapses to a hamburger, hero stacks, features go 3-up → 2-up, pricing stacks |
| `768px`  | Two-column sections stack, features go 2-up → 1-up, footer columns go 3-up |
| `640px`  | Email capture stacks input over button, feature cards centre, testimonial footer stacks |

## Structure

```
index.html      Semantic markup — one <section> per page area
style.css       Desktop-first styles, then the four media queries
index.js        Mobile menu open/close
assets/         Images, icons and logos
```

### Layout notes

- **Flexbox everywhere.** Every multi-column area (`nav`, hero, features grid, pricing, footer)
  is a flex container. Percentage widths mean most layouts need no extra CSS to reflow on
  laptops — only the deliberate breakpoints above.
- **`.row` / `.row__narrow`** are the two container widths (1280px / 1024px), centred with
  `margin: 0 auto`. `.container` supplies the vertical rhythm (96px).
- **Decorative SVGs** (the dot grids and background blobs) are defined once in a
  `<defs>` block at the bottom of the page and reused with `<use>`, rather than repeated inline.
- **The mobile menu** is CSS-driven: `index.js` only toggles a `menu--open` class on `<body>`,
  and the stylesheet handles the slide-in transition and scroll lock.

### Accessibility

- Buttons carry `aria-label`s where their content is icon-only.
- The hamburger reports state with `aria-expanded`, and the menu closes on `Escape`.
- Decorative images and SVGs are `alt=""` / `aria-hidden="true"` so screen readers skip them.
- The email field has a real `<label>`, visually hidden with a `.sr-only` utility.

## Running locally

No build step — open `index.html`, or serve the folder:

```bash
python -m http.server 5500
# then visit http://127.0.0.1:5500
```

## Verification

Checked against the target with Playwright at 1440 / 1100 / 800 / 390px:

- Full-page height matches the target **exactly** at 1440px and 1100px (6708px / 6775px), and within
  0.2% at tablet and mobile.
- Every section (`#landing`, `#features`, `#quality`, `#steps`, `#values`, `#pricing`,
  `#testimonials`, `#start`, `footer`) matches the target's rendered height to the pixel at 1440px.
- No console or page errors; all images load; all in-page anchors resolve.
- Mobile menu opens, closes via X / `Escape` / link tap, and the hamburger is correctly
  hidden above 1024px.

## Out of scope

The FAQ accordion component, per the assignment brief.

## Credits

Design is the Treact template supplied by Front End Simplified as the module's target.
Value icons are from [Feather Icons](https://feathericons.com).
