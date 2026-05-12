# DigiTools — Digital Tools Buying Platform

This repository is a **front-end assignment** for building **DigiTools**, a responsive marketing and e-commerce style landing page where users browse digital products, add them to a cart, and complete a simple checkout flow. The UI follows a **purple / violet and blue** design system aligned with the course design reference (Penpot / Figma-style mockups).

---

## Assignment overview

**Goal:** Implement a production-quality single-page application (SPA) that presents a fictional “digital tools marketplace,” demonstrates component structure, client-side state, and polished styling—without a real payment backend.

**What you are expected to demonstrate:**

- A coherent **multi-section layout** (navigation, hero, stats, products vs. cart, steps, pricing, call-to-action, footer).
- **Responsive** behavior from mobile to desktop.
- **React state** for the shopping cart (`useState`, hash sync for Products / Cart views).
- **User feedback** via **React-Toastify** for add-to-cart, duplicate items, remove, and checkout.
- Styling with **Tailwind CSS v4** and **DaisyUI** components where helpful.
- **Semantic, accessible** landmarks and labels (e.g. cart button `aria-label`).

---


## Features implemented

- **Navbar:** Logo, anchor links (Products, Features, Pricing, Testimonials, FAQ), cart icon with **item count badge**, Login / Get Started. Cart icon opens the **Cart** tab and scrolls to the shop section.
- **Hero:** Headline, supporting copy, primary and secondary CTAs, hero image from `/public/assets`.
- **Stats bar:** Three metrics on a full-width purple band (`#testimonials` id for nav alignment).
- **Premium Digital Tools:** Section title and subtitle; **pill toggle** between **Products** and **Cart** (URL hash `#products` / `#cart` kept in sync).
- **Products:** Responsive **grid** (1 → 2 → 3 columns); each card shows icon, name, description, price period, tag, feature list, **Buy Now** (toast on success / duplicate).
- **Cart:** Line items with remove (toast), **total**, **Proceed to Checkout** (clears cart + success toast).
- **Steps:** Three onboarding-style cards.
- **Pricing:** Three tiers with highlighted “Pro” plan.
- **CTA strip:** Pre-footer purple band with Explore Products / View Pricing.
- **Footer:** Multi-column links, brand blurb, **Social Links** row with circular icon buttons (YouTube, Facebook, LinkedIn).

---

## Project structure

```
├── public/
│   └── assets/           # Static images (hero, brand, product icons, etc.)
├── src/
│   ├── components/       # UI sections (Navbar, Banner, Stats, …)
│   ├── data/
│   │   └── products.json # Product catalog (id, name, price, features, icon paths)
│   ├── utils/
│   │   └── scroll.js     # Smooth scroll helper for in-page anchors
│   ├── App.jsx           # Cart state, tab + hash sync, layout composition
│   ├── main.jsx
│   └── index.css         # Tailwind + DaisyUI plugin + base tokens
├── index.html
├── package.json
└── vite.config.js        # React + Tailwind Vite plugin
```

---

## Getting started

**Prerequisites:** Node.js 18+ (recommended LTS).

```bash
# Install dependencies
npm install

# Development server (hot reload)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Lint
npm run lint
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Data and assets

- **Catalog:** `src/data/products.json` — edit this file to add or change products. Each item supports `icon` (emoji fallback) and `iconSrc` (path under `public/`, e.g. `/assets/...`).
- **Images:** Place files in `public/assets/` so they are served at `/assets/...`.

---

## Design reference

Visual layout and colors are intended to match the **DigiTools** assignment mockups (Penpot / Figma): white content areas, **purple primary** (`#7c3aed`), **gradient CTAs** (violet → blue), and a dark footer. Exact pixel parity may vary; the structure and hierarchy follow the provided screens.

---

## Author / course context

This project is submitted as part of **B-13-A-6** (hero / landing + platform UI) coursework: a **DigiTools** digital tools buying platform built with **Vite + React + Tailwind + DaisyUI + React-Toastify**, fully responsive, with meaningful copy (no lorem ipsum in user-facing product text).

---

## License

Private / educational use unless otherwise specified by your institution.


## Author
Git-Hub: Hafizur-Rahman-SD

