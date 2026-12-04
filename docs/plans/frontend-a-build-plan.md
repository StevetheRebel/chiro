# Chiro Frontend A build plan

This is an earlier planning reference. Use [the current verified frontend build queue](../../web/docs/build-plan.md) for implementation status and next steps.

The PLP submission is due **Saturday, 5 December 2026 at 11:59 p.m. EAT**. The first deliverable is a shopper journey that starts on the homepage and ends with a real order and delivery progress. This plan uses the supplied *Chiro Website Design (1).pdf* as the homepage design reference and the current issues for acceptance criteria. Build inside `web/` with React Router, Tailwind and the existing shadcn preset. Use the [frontend style guide](../web/style-guide.md) and [sitemap](design/brand-and-sitemap.md) for shared styling and routes.

## Page ownership and routes

| Owner | Pages | Planned paths |
| --- | --- | --- |
| Frontend A · [#7](https://github.com/isikamonica-lgtm/chiro/issues/7) | Home, nearby catalogue, product details, public vendor storefront, sign-in, registration, profile and browsing location | `/`, `/products`, `/products/:productId`, `/vendors/:vendorId`, `/sign-in`, `/sign-up`, `/account` |
| Frontend A · [#8](https://github.com/isikamonica-lgtm/chiro/issues/8) | Cart, checkout, order history and order details | `/cart`, `/checkout`, `/account/orders`, `/account/orders/:orderId` |
| Frontend B · [#9](https://github.com/isikamonica-lgtm/chiro/issues/9) | Vendor application and workspace, admin review and assignment | Use the sitemap's `/sell` route for **Sell on Chiro** and confirm the handoff with Frontend B. |
| Frontend B · [#10](https://github.com/isikamonica-lgtm/chiro/issues/10) | Assigned-deliveries workspace | Use the rider routes in the sitemap. Coordinate how pickup and delivery updates appear in buyer order details. |

## Build sequence

### 1. Establish the shared shopper layout

- Work from current `main`. Reuse the existing router and theme tokens. Add a shopper layout with a shared header, footer and route outlet. Keep page code and reusable components separate.
- Put the location picker, search, cart and **My orders** in the shared navigation. Keep the header and navigation usable at phone widths. Use the project wordmark in light and dark modes.
- Share the chosen location and cart state across shopper routes. Allow signed-out shoppers to browse. Send users back to checkout or their previous page after sign-in.
- **Done when** the shopper shell renders on home and catalogue routes, both themes work, and someone can use keyboard navigation and change their browsing area.

### 2. Build the homepage from the PDF

| PDF section | Build behaviour |
| --- | --- |
| Category sidebar, vendor photograph and three entry cards | Open the relevant catalogue or information destination. Keep the vendor photo prominent, use a real text heading, and collapse the categories into a mobile control. |
| **Your Recent Finds** | Track opened product details in local browser storage if time allows. Use **View all** if there is a history destination. Hide the section until there is viewing history. |
| **Groceries & Produce** and the electronics banner | Link to the same catalogue page with the correct category selected. Use **Electronics & Appliances** if appliances are included in the agreed category. Use the same name on the banner, category menu and results. |
| **Featured Products** grouped by category | Reuse the catalogue product card. Show real products for the selected area once the catalogue is connected. Use seeded products during development. |
| Errand and vendor cards, then footer | Keep **Explore errands** distinct from **Become a tasker**. Link **Sell on Chiro** to Frontend B's application route when it is ready. Wire **My orders** to buyer order history. |

Use the repeated sneaker entries, ratings, discounts and phone number as visual placeholders from the reference. Use product-specific media and KSh prices with purchasing units in the build. Only show ratings, discounts, wishlist and support phone controls when the data or destination exists. Export the hero and cutout images as individual assets. Use the existing Chiro SVGs for the logo. Keep motion subtle, use stable skeleton layouts and respect reduced-motion preferences.

### 3. Complete browse, details and account flows

- Put search and catalogue filters in the URL so links from home and browser back navigation restore the selected category. Prioritise nearby results within about **3 km** and offer a clear action to widen the search.
- Support manual location selection. When device location is available, let the shopper confirm or correct the suggested area. Cover permission denied, an empty catalogue, a failed request and an out-of-stock product.
- Product details should show vendor, locality, price and unit, stock and fulfilment options. Link the vendor name to the public storefront.
- Use local fixtures through the same data interface that will call the API. Confirm request and response examples with Backend A for auth and permissions [#2](https://github.com/isikamonica-lgtm/chiro/issues/2) and catalogue and nearby search [#3](https://github.com/isikamonica-lgtm/chiro/issues/3). The local API checkout currently exposes the scaffold root controller, so check teammates' branches when confirming available endpoints.
- **Done when** a shopper can browse after denying location, see a 2 km match, widen to include a 4 km match and open a product with clear availability.

### 4. Complete cart, checkout and tracking

- Group items by vendor and allow quantity updates and removal. Display delivery availability by vendor and collect the drop-off details. Keep browsing location separate from the confirmed delivery address.
- Submit one checkout for two vendors and show one order reference. If stock changes at submission, identify the affected item and keep the shopper's cart and entered details available for correction.
- Display one status per vendor on the order detail page. A single order can show **Delivered** and **Preparing** at the same time. Use the statuses provided by the API and avoid promising arrival times without an estimate.
- Confirm cart and checkout payloads, stock errors and buyer-visible order data with Austine on [#4](https://github.com/isikamonica-lgtm/chiro/issues/4) and [#5](https://github.com/isikamonica-lgtm/chiro/issues/5). Share the status mapping with Frontend B for [#9](https://github.com/isikamonica-lgtm/chiro/issues/9) and [#10](https://github.com/isikamonica-lgtm/chiro/issues/10).

### 5. Verify and hand off

- Open two focused PRs. Use **#7** for the shopper shell, home, discovery and account screens. Use **#8** for cart, checkout and tracking. Include desktop and mobile screenshots, commands run, and one successful flow plus one relevant failure case per issue.
- Run `npm run lint` and `npm run build` from `web/`. Test direct navigation and refresh on a product page and a protected order URL in the deployed app.
- Give the Integrator a short demo script. A shopper selects an area manually, finds nearby products, checks out from two approved vendors, and sees a delivery update for one vendor while the other is preparing. Rehearse this with Frontend B on the deployed build before the submission deadline. [Release issue #11](https://github.com/isikamonica-lgtm/chiro/issues/11)

## Scope decisions for the team

- **Services and errands.** The homepage can explain both. Use an informational destination until the team agrees on service requests, custom errands or tasker registration and assigns an owner. The current delivery issues still call for manual rider assignment. Confirm whether the buyer-facing label should change to **tasker** for that role.
- **Checkout.** Confirm how the API returns a stock conflict and whether the whole order stays unsubmitted when one item becomes unavailable. Use agreed examples in PR reviews.
- **Order of work.** Suggested target for **3 December** is shell, homepage and discovery with fixtures. Use **4 December** for the API connections and the two-vendor checkout flow. Reserve **5 December** for deployed verification, fixes and rehearsal.

