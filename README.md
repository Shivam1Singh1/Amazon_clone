# Amazon Clone

## Application Overview

A front-end recreation of Amazon's storefront across five pages — home, product
detail, cart, sign-in and sign-up — built with hand-written HTML, CSS and
vanilla JavaScript. No framework, no build step, no dependencies.

There is no backend, but the parts that normally require one are implemented in
the browser: the cart is real and persists, search genuinely filters, product
pages render from a catalogue, and the forms validate.

## Key Features

- **Hero carousel** — six banners that cross-fade, with previous/next controls,
  clickable dots, touch swipe and arrow-key navigation. Auto-advances every 5s
  and pauses on hover, on keyboard focus and while the tab is hidden; does not
  animate at all under `prefers-reduced-motion`.
- **Product rails** — horizontally scrolling strips whose arrow buttons appear
  only when there is somewhere to scroll. The mouse wheel scrolls a rail
  sideways but hands scrolling back to the page at the rail's end, so the page
  never feels stuck.
- **Search** that filters the catalogue by text and category, rendering a
  results grid at `index.html?q=…&c=…` with a proper empty state.
- **Product pages** rendered from the catalogue entry named by `?id=…`, with
  price, discount percentage and savings computed from the data rather than
  hardcoded, plus a colour picker, specification table and feature bullets —
  each hidden when a product has nothing to show.
- **Generated delivery estimates** computed at page load, so the page never
  shows a stale date and the order-within countdown is real.
- **Working cart** backed by `localStorage`: quantity selection, delete, save
  for later with its own list and move-to-cart, share, live subtotals, item
  counts and a free-shipping threshold.
- **Cross-tab synchronisation** — a cart change in one tab updates the badge in
  another.
- **Form validation** on sign-in and sign-up for email/phone format, name and
  password length. Nothing is flagged before the first submit, so the layout
  never shifts out from under a click; thereafter errors correct themselves live
  as you type.
- **Accessibility** — skip link, visible focus rings, labelled controls,
  descriptive alt text, and accessible names matching visible labels.
- **Responsive** from 390px up with no horizontal overflow at any width.

## Technology Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 (five static pages) |
| Styling | CSS3 — a design-token system for colours, spacing, radii and shadows |
| Logic | Vanilla JavaScript (ES5-compatible syntax, IIFE-scoped, strict mode) |
| Browser APIs | `localStorage`, `CustomEvent`, `URLSearchParams`, Clipboard, Page Visibility |
| Dependencies | None |
| Build tooling | None |

## Technical Implementation

**A shared cart store with event-driven updates.** The cart lives in one module
that wraps `localStorage` behind read/write functions and dispatches a
`cart:change` `CustomEvent` after every mutation. Anything that displays cart
state — the nav badge, the cart page, the subtotal — listens for that event
rather than polling or being called directly, which is what keeps the pages
consistent without any of them knowing about each other.

**Defensive storage reads.** Every read parses inside a `try`, checks that the
result is actually an array, and filters each line against a validity predicate
requiring a string `id` and a finite positive `qty`. A corrupt, truncated or
hand-edited store therefore yields an empty cart rather than throwing, and
writes are wrapped too, so a page loaded in private-browsing mode still
functions with persistence simply unavailable.

**A catalogue as the single source of truth.** Product data — titles, prices,
images, specifications, categories — lives in one data module that every page
reads. Prices, discounts and savings are derived from it at render time, so
there is no second place for them to disagree.

**Validation as a rule table.** Each field maps to a predicate returning either
an empty string or the message to display, which keeps the validation rules
separate from the wiring that runs them. Validation is armed only after the
first submit attempt; before that, no field reports an error, which is what
prevents a layout shift from displacing the button mid-click.

## Installation & Execution

No dependencies and no build. The application lives in the `Amazon/` directory.

```bash
# Open directly
start Amazon/index.html          # Windows
open Amazon/index.html           # macOS
xdg-open Amazon/index.html       # Linux
```

```bash
# Or serve it (recommended)
npx serve Amazon                 # http://localhost:3000
cd Amazon && python3 -m http.server 8000
```

To deploy, publish the `Amazon/` directory as a static site; no configuration is
needed.
