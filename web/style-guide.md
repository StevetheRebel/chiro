# Chiro frontend build guide

Use this guide to build and review screens in `web/`. Chiro's brand kit defines the identity and logo usage, and the sitemap lists the intended routes. The [project concept](../concept.md) describes the product rules.

## Where to build

| Path | Responsibility |
| --- | --- |
| [`index.html`](index.html) | Browser entry point and page metadata |
| [`src/main.tsx`](src/main.tsx) | React bootstrap and the existing `BrowserRouter` |
| [`src/App.tsx`](src/App.tsx) | Route definitions and the route fallback |
| [`src/index.css`](src/index.css) | Tailwind import, shared theme tokens and global styling |
| [`components.json`](components.json) | shadcn configuration for Radix Vega and the `@/` import aliases |
| `src/pages/` | Add route-level screens here as needed. A page owns its layout, data loading and page-level states. |
| `src/components/` | Add shared UI here when it is reused across screens, such as buttons, fields, product cards and status labels. |
| `public/` | Static assets served by Vite, including the Chiro mark. |

Use React Router links for navigation and native buttons for actions. The homepage has its own marketplace header. Products, Services, and Errands share a compact browse header. Use the same visual components in vendor, admin, and rider workspaces, with navigation and actions suited to each role. See the [build plan](docs/build-plan.md) for route ownership and progress.

## Tailwind and shared tokens

[`src/index.css`](src/index.css) imports Tailwind CSS 4 and holds the shared `@theme` tokens. Use Tailwind utilities in components. Add approved colours and fonts to the theme when a screen first needs them. [Tailwind theme variables](https://tailwindcss.com/docs/theme)

| Token or utility suffix | Value | Use | Availability |
| --- | --- | --- | --- |
| `forest` | `#164A3B` | Primary actions, links, headings and focus on light surfaces | In the scaffold |
| `market-paper` | `#FAF6ED` | Marketplace background and focus on dark surfaces | In the scaffold |
| `ink` | `#202C26` | Body text, prices and table data | In the scaffold |
| `white` | `#FFFFFF` | Forms, cards, dashboard surfaces and text on Forest | Built-in Tailwind utility |
| `muted-ink` | `#536459` | Seller, locality and other supporting information | Add to `@theme` when needed |
| `clay` | `#A63D29` | Category banners, brand accents, and clearly labelled error states | In the theme |
| `peach` | `#F5B69D` | Warm secondary accents with Ink text | Add to `@theme` when needed |
| `sage` | `#E2EBDA` | Locality cues and selected filters with Forest text | Add to `@theme` when needed |
| `divider` | `#DADDD4` | Card borders, table separators and dividers | Add to `@theme` when needed |
| `control-border` | `#75877D` | Form-field boundaries on light surfaces | Add to `@theme` when needed |

For a new token, define its approved value in `@theme`, such as `--color-muted-ink: #536459;`. That produces utilities such as `text-muted-ink`. Use these named utilities for shared colours throughout the UI.

### shadcn components

Chiro uses shadcn preset `b6US9GyEAS` with Radix Vega and Lucide. Add generated primitives from `web/` with the shadcn CLI as screens need them. Import them from `@/components/ui/`. Keep shared Chiro patterns, such as product cards and delivery status, in `src/components/`.

Use semantic utilities such as `bg-background`, `text-foreground`, `bg-primary` and `border-input` with shadcn components. The light theme maps these to Chiro's approved colours. Use `rounded-lg` for cards that need the 12 px base radius.

Use the shared [Button](src/components/ui/button.tsx) for button-style actions. Use `asChild` with a React Router link when the action navigates. The shopper uses `marketplace` for dark actions and `marketplace-inverse` for light actions on photo backgrounds. Use `touch` or `touch-icon` for 44 px controls. Keep shared styling in component variants.

## Typography and price display

| Use | Typeface | Size | Weight |
| --- | --- | --- | --- |
| Storefront headline | Bricolage Grotesque | 36–56 px | 700 |
| Page heading | Bricolage Grotesque | 28–36 px | 700 |
| Section heading | Bricolage Grotesque | 22–28 px | 650–700 |
| Body, navigation and form inputs | DM Sans | 16 px | 400–600 |
| Product names and prices | DM Sans | 16–18 px | 650–700 |
| Vendor, locality and table metadata | DM Sans | 14 px | 400–500 |

The frontend now uses DM Sans for body text. The selected shadcn preset supplies Space Grotesk as `font-heading`. Bricolage Grotesque is still the brand's planned display font. Use around 1.5 line height for body copy and 1.05–1.2 for headings. Use one descriptive `h1` per screen and retain logical heading order.

Use `tabular-nums` for aligned prices, quantities and totals. Keep currency and unit together, for example **KSh 120 / kg**.

## Layout and spacing

- Start with the mobile layout and layer on Tailwind breakpoints where content needs more room. Keep the homepage search full width on small screens. In the browse header, keep the hamburger, full wordmark, search, and cart on one row. Put location and catalogue filters near the results. [Tailwind responsive design](https://tailwindcss.com/docs/responsive-design)
- Use an 8 px spacing rhythm, with 4 and 12 px for tighter internal gaps. Prefer 16 or 24 px for card padding, 24 or 32 px between sections, and 12 px corners on cards and controls where appropriate.
- Start shared marketplace gutters at `px-4 sm:px-6 lg:px-8`. Centre the content and cap the width on large screens. Keep form copy and labels to a readable line length.
- Give interactive targets at least 44 × 44 px of hit area. Keep focused fields and buttons visible when a header or cart summary is sticky.
- Let product grids reflow and checkout sections stack. Keep dashboard actions close to the row they affect. If a data table needs horizontal scrolling, confine it to the table region.

For a product grid, start with `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`. The shared product card uses a stable inset 5:4 photo crop. On desktop checkout, use the wider column for the form and a narrower column for the order summary. Stack them in that order on mobile.

### Category navigation

- Align the open browse card with the homepage content gutters. Use one outer border and a light divider at the category column. On desktop show subcategories beside the category list and place the photo next to its description. On phones expand subcategories inline.
- Put Products and Services in an outlined toggle above the card. Use a raised sage indicator with a short slide and respect reduced-motion preferences.
- Keep words visible beside utility icons. The homepage shows a handbag beside **My orders** and a circle-user icon to the right of **Sign in**. Use the full wordmark as the home link.

## Build the screens

| Screen | Layout and content to build |
| --- | --- |
| **Marketplace and search** · `/`, `/products` | Use a header with the Chiro logo, current location, search and cart link. Put category and price filters before the product grid. Show **Near you** first and offer **Search other areas** to widen the results. Keep the location visible if the search returns nothing. |
| **Product details** · `/products/:productId` | Put the photo, product name, price and purchasing unit, seller, locality and stock near **Add to cart**. Show available fulfilment options. Label out-of-stock items and disable the add action when stock is unavailable. |
| **Location and sign-in** · `/account`, `/sign-in`, `/sign-up` | Provide **Use my location** and a manual choice. Let users confirm or correct a suggested area. Preserve the chosen location and cart through sign-in so buyers can return to checkout. |
| **Cart and checkout** · `/cart`, `/checkout` | Show products and prices in one cart list. Put quantity controls and stock messages beside the affected item. At checkout, group fulfilment by vendor, show delivery availability, collect drop-off details, and use one **Place order** action. Explain that delivery timing can vary with preparation time and distance. |
| **Buyer order details** · `/account/orders/:orderId` | Lead with a single order reference. Show a labelled status or timeline for each vendor. The page must represent one vendor as **Delivered** while another is still **Preparing**. |
| **Vendor workspace** · `/sell`, `/seller/*` | Show application status, then put stock, product editing and active orders where the vendor can reach them quickly. Give the vendor a clear **Mark ready for pickup** action. Use a compact summary or table for monthly product performance. |
| **Admin workspace** · `/admin/*` | Use scannable lists for vendor applications and orders. Show order fulfilment by vendor on the order details screen and place **Assign rider** beside the relevant delivery. Group review and assignment actions with the records they affect. |
| **Rider workspace** · `/rider/deliveries/*` | Build for a phone first. Show pickup, drop-off and handoff details on the delivery screen. Make **Mark picked up** or **Mark delivered** the primary action when available. Keep the last confirmed status visible if an update fails. |

Use the agreed location and fulfilment data. The approximately 3 km discovery radius controls which listings appear as nearby. Show arrival estimates only when the API provides reliable estimates for the selected drop-off point.

## Components and states

| Component | Styling rule |
| --- | --- |
| Primary button | Forest fill with White text. Use a specific action label such as **Place order**. Reserve the strongest treatment for the main action. |
| Secondary button and links | Use a light or outline button for secondary actions. Use underlined Forest for text links in content. |
| Form fields | Use White surfaces, visible labels and the Control Border token. Attach validation messages to their fields. Keep entered values visible when a submit fails. |
| Filters and status | Use Forest on Sage for selected filters. Show text for stock, validation, approval and delivery states. Clay can support an error message. |
| Product cards | Use White surfaces, 12 px corners, and an inset 5:4 photo. Show product name, price and unit, seller, locality, and availability. Show the currency once to the left of the amounts. Place the struck-through previous amount above the current amount and the unit under the price. Show ratings when supplied. |
| Loading, empty and error | Give each state a clear message and its next action when available. Preserve the layout while loading. For an empty local search, show the selected location and an action to widen the search. |
| Order confirmation | Show one order reference and separate fulfilment status for each vendor. Keep stock and delivery messages beside the affected vendor group. |
| Logo and icons | Use the approved horizontal logo in the main navigation and the kiondo mark for compact placements. Give icon-only controls an accessible label and keep decorative icons out of the accessibility tree. |

Use the same delivery labels across buyer, vendor, admin and rider screens: **Placed → Preparing → Ready for pickup → Picked up → Delivered**. Display the active status as text. Link messages to the affected field, item or vendor where possible, and show success after the backend confirms the action.

Example using the existing theme tokens:

```tsx
<button
  type="submit"
  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-forest px-4 py-2 font-semibold text-white hover:bg-forest/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest disabled:opacity-50"
>
  Place order
</button>
```

Use `lift-on-hover` for the homepage hero cards, product cards, and category banners. It moves the card up 4 px on hover and respects reduced motion.

## Before merging a screen

- Check a small phone and desktop viewport. Verify that content reflows and the main action stays reachable.
- Navigate with the keyboard. Check visible focus, field labels, and the order in which controls receive focus.
- Check at least 4.5:1 contrast for normal text and 3:1 for large text. Give errors, selection and status a text or shape cue as well as colour. [WCAG contrast guidance](https://www.w3.org/TR/WCAG22/#contrast-minimum)
- Verify the relevant loading, empty, error and success states. Respect reduced-motion preferences for animated feedback.
- Run `npm run lint` and `npm run build` from `web/`.
