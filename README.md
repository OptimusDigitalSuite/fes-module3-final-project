# Treact Landing Page

A responsive landing page for "Treact", a made-up React template product. It has a hero, features, steps, values, pricing, testimonials, an email sign-up section and a footer. I built it as the Module 3 ("Build and Apply") final project for the Front End Simplified course, recreating the design the course supplied as the target.

**Live:** https://fes-module3-final-project.vercel.app

## Features

- Semantic HTML with one `<section>` per page area and in-page anchor navigation
- Flexbox layout throughout, built desktop-first, with four breakpoints (1280 / 1024 / 768 / 640px)
- Mobile hamburger menu. JS only toggles a class; CSS handles the slide-in and the scroll lock. It closes on X, Escape or a link tap, and the button reports `aria-expanded`
- Decorative SVGs are defined once in a `<defs>` block and reused with `<use>`
- Accessibility: `aria-label` on icon-only buttons, decorative images hidden from screen readers, and a real (visually hidden) `<label>` on the email field
- Out of scope per the brief: the FAQ accordion

## Tech stack

| | Version |
|---|---|
| HTML5, CSS3 (Flexbox, media queries), vanilla JavaScript | No framework, no build step |
| `package.json` / npm dependencies | None |
| Node.js | Not required |
| Google Fonts: Inter | Loaded via CSS `@import` (unversioned) |
| Feather Icons | Value-section icons, pasted inline as SVG (no library loaded) |
| Hosting | Vercel (static) |

## Getting started

```bash
git clone https://github.com/OptimusDigitalSuite/fes-module3-final-project.git
cd fes-module3-final-project
```

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .                  # needs Node, then visit http://localhost:3000
python -m http.server 5500   # then visit http://127.0.0.1:5500
```
