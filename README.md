# Amazon Clone

A front-end recreation of Amazon's storefront, built with hand-written HTML, CSS and vanilla JavaScript — no framework, no build step, no dependencies.

It covers five pages: the home page, a product detail page, the cart, sign-in and sign-up. There is no backend, but the parts that normally need one are implemented in the browser: the cart is real and persists, search really filters, product pages render from a catalogue, and the forms validate.

---

## Features

### Storefront

- **Hero carousel** — six promotional banners that cross-fade, with previous/next controls, clickable dots, swipe support on touch, and arrow-key navigation. It auto-advances every 5s and pauses on hover, on keyboard focus, and while the tab is hidden. It does not animate at all when the visitor has `prefers-reduced-motion` set.
- **Category rows** that overlap the faded bottom of the hero, the way the real storefront does.
- **Product rails** — horizontally scrolling strips with arrow buttons that appear only when there is somewhere to scroll. The mouse wheel scrolls a rail sideways, but hands scrolling back to the page once the rail reaches its end, so the page never feels stuck.
- **Search** — the nav search filters the catalogue by text and category and renders a results grid at `index.html?q=…&c=…`, including a proper empty state.

### Product page

- Renders from the catalogue entry named by `?id=…`, defaulting to the featured headset.
- Price, discount percentage and savings are computed from the data rather than hardcoded.
- **Delivery estimates are generated at page load**, so the page never shows a stale date, and the order-within countdown is real.
- Colour picker, specification table and "About this item" bullets, each hidden when a product has nothing to show rather than leaving an empty gap.
- **Add to Cart** and **Buy Now** both work.

### Cart

- Backed by `localStorage` — items survive reloads, and a change in one tab updates the badge in another.
- Quantity selector, delete, **save for later** (with its own list and move-to-cart), and share (copies the product link).
- Live subtotals, item counts and a free-shipping threshold that tells you how much more you need.
- Empty state with a route back into the store.

### Accounts

- Sign-in and sign-up forms with real validation: email/phone format, name, and password length.
- Errors surface on submit and then correct themselves live as you type. Nothing is flagged before the first submit, so the layout never shifts out from under a click.

### Throughout

- **Zero WCAG 2.1 AA violations** (axe-core, all five pages): skip link, visible focus rings, labelled controls, descriptive alt text, and accessible names that match visible labels.
- Responsive from 390px up, with no horizontal overflow at any width.
- A design-token system in `base.css` — colours, spacing, radii and shadows are defined once.

---

## Technology stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 with custom properties |
| Behaviour | Vanilla JavaScript (ES5-compatible, no transpiling) |
| Storage | `localStorage` |
| Images | Local JPEG/PNG assets under `asset/` |
| Build tooling | None |

---

## Project structure

```
Amazon_clone/
└── Amazon/
    ├── index.html      Home — carousel, category rows, rails, search results
    ├── product.html    Product detail (reads ?id=)
    ├── cart.html       Shopping cart
    ├── sign_in.html    Sign-in form
    ├── sign_up.html    Account creation
    │
    ├── base.css        Design tokens, reset, nav, footer, buttons, cards
    ├── index.css       Home-page layout
    ├── product.css     Product-page layout
    ├── cart.css        Cart layout
    ├── auth.css        Sign-in and sign-up
    │
    ├── data.js         Product catalogue (shared by every page)
    ├── script.js       Cart store, nav, search, rails, toasts
    ├── home.js         Carousel, rails, search results
    ├── product.js      Product rendering and add-to-cart
    ├── cart.js         Cart rendering and mutations
    ├── auth.js         Form validation
    │
    └── asset/          Logos, icons, banners, category and product imagery
```

Every page loads `base.css` plus one page stylesheet, and `data.js` + `script.js` plus one page script. The nav and footer are repeated as real markup in each page rather than injected, so they render before JavaScript runs.

---

## How it works

### The catalogue (`data.js`)

One array of product objects is the single source of truth. Each entry carries its title, brand, image, alt text, price, list price, rating and category; richer entries add specs, feature bullets, colours and a breadcrumb. `window.CATALOG` exposes `byId`, `byRail`, `search` and `categories`.

Adding a product to the store means adding one object here — it then appears in the rails, in search, and at its own `product.html?id=…` with no other changes.

### The cart (`script.js`)

`window.Store` wraps `localStorage` behind `add`, `setQty`, `remove`, `count`, `subtotal` and `lines`. Only `{id, qty}` pairs are stored; prices and titles are joined from the catalogue on read, so a price change never leaves a stale copy in someone's cart. Every write dispatches a `cart:change` event that the badge and the cart page listen for. Corrupt or unavailable storage degrades to an empty cart instead of throwing.

### Rendering

`UI.cardMarkup()` builds the product card used by the rails, the search grid and the related-products strip, so one change restyles all three. All interpolated text goes through `UI.escapeHtml`.

---

## Running the application

No installation or build step:

```bash
cd Amazon_clone/Amazon
start index.html          # Windows
open index.html           # macOS
```

Or serve the folder with any static server:

```bash
npx serve .
python -m http.server 8000
```

A static server is the better option — `file://` blocks the clipboard API used by the cart's Share action, though everything else works either way.

---

## Scope and limitations

- **No backend.** Checkout reports that it is not implemented rather than pretending to take an order, and the sign-in forms validate input but authenticate nobody.
- **The cart is per-browser.** It lives in `localStorage`, so it does not follow you to another device.
- **One photograph per product.** The product gallery shows a thumbnail strip only when a product genuinely has multiple images, rather than padding it with other products' photos.
- **Catalogue data is illustrative.** Titles, brands and specifications describe what is actually in each photograph; prices, ratings and review counts are plausible placeholders.
- **Not affiliated with Amazon.** This is a learning project that reproduces the visual design; the trademarks and product imagery belong to their owners.

`asset/hero_image.jpg`, `asset/product2-9.jpg` and `asset/product2-10.jpg` are unused — the latter two duplicate other product photos.

---

## Browser support

Any current version of Chrome, Edge, Firefox or Safari. The layout uses CSS grid, flexbox, custom properties and `aspect-ratio`.
