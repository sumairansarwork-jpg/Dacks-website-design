# Dacks On Dacks Off — website

React rebuild of [dacks-on.com](https://dacks-on.com), the Aussie slang board game.
Same copy as the live site, with a new design, original illustrations and motion.

## Stack

- React 19 + TypeScript + Vite
- React Router (client-side routing)
- Motion (animation), Lenis (smooth scroll)
- Fonts: Bowlby One (display), Figtree (body), Caveat (handwritten notes), self-hosted via Fontsource

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, slang flip cards, what's inside, koalas, FAQ |
| `/shop` | Shop |
| `/product/dacks-on` | Product |
| `/cart` | Cart (kept in localStorage) |
| `/my-account` | Login |
| `/faqs` | FAQs |
| `/enquiry` | Enquiry form (opens the visitor's email app, addressed to info@dacks-on.com) |
| `/blog`, `/blog/:slug` | 35 articles carried over from the old site |

Old WordPress URLs (`/shop-2/`, `/cart-2/`, `/my-account-2/`, `/<post-slug>/`) redirect to the new routes.

## Where things live

- `src/data/site.ts`: all page copy, price, contact details. Change the price here and it updates everywhere.
- `src/data/posts.json`: blog articles.
- `src/art/CardArt.tsx`: the SVG illustrations (cards, koala).
- `src/components/GameBox.tsx`: the 3D game box.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages.
In the repo, set **Settings → Pages → Source** to **GitHub Actions** once.

## Not yet connected

- **Checkout:** the cart works, but "Proceed to checkout" shows a message until a Stripe (or Shopify/WooCommerce) checkout is connected.
- **Login:** the My account form validates input but has no customer accounts behind it yet.
- **Enquiry form:** opens the visitor's email app. Swap in a form service (Formspree, Netlify Forms, etc.) to send directly.
