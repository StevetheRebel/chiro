# Chiro frontend build plan

**Submission deadline** · Saturday, 5 December 2026 at 11:59 p.m. EAT

The release flow starts with vendor approval, continues through nearby discovery and a two-vendor checkout, and ends with a buyer seeing delivery progress for each vendor. Build in one React app under `web/`. Use the supplied homepage PDF as the visual reference and the [frontend style guide](../style-guide.md) for implementation. Record decisions, reproducible errors, fixes, and open questions in the [build log](build-log.md).

## Current milestone · Shopper navigation (#7)

| Routes | Navigation in place |
| --- | --- |
| `/` | The homepage owns its layout. Its utility bar includes Shopping helpline, My orders, and Sign in. The landing section uses the vendor photo as a background, a category overlay, and entry cards for Products, Services, and Errands. |
| `/products`, `/products/:productId`, `/services`, `/errands` | The shared browse header uses the full wordmark as the home link, a hamburger menu, scoped search, and cart. The hamburger menu offers Products and Services. Enter Errands from the homepage. |
| `/sell`, `/help`, `/account/orders`, `/sign-in`, `/cart` | A compact shared header provides the home link. The seller entry adds Sign in. |

Both category menus read the [local fixture](../src/features/browse/categories.fixture.json). Category links pass `category` and `subcategory` in the URL. Search passes `q` to the route for the current area. The browse menu restores the applicable filter selection when reopened.

1. **Run the frontend** from the repository root with `npm --prefix web run dev`. If dependencies are missing, install the locked dependencies with `npm --prefix web ci` first.
2. **Check the navigation** on desktop and mobile. Open the menu with a keyboard, choose a subcategory, submit a search, and refresh the destination. Run lint and build before opening a PR for [#7](https://github.com/isikamonica-lgtm/chiro/issues/7).
3. **Continue with the catalogue and the remaining homepage sections.** The sample catalogue and product details support the Recent Finds flow. Services, Errands, and the utility destinations still use placeholders. Confirm the API's category identifiers, slugs, order, and image fields before replacing the fixture. Add shopping location with nearby discovery and fill in the helpline once the number is confirmed.

In parallel, **Frontend B** can build the `/sell` form and the vendor review list using matching sample applications. Center the first handoff on one vendor moving from **Pending** to **Approved**. Agree on any shared `App.tsx` edits before opening overlapping PRs.

## 1. Agree on the routes and API examples

- [ ] **Frontend A and Frontend B** agree on layouts, route groups, shared components, and auth redirects before adding pages to `App.tsx`.
- [ ] **Backend A** supplies example responses for sign-in and permissions, vendor approval, product listings, and nearby search. [Auth and approval #2](https://github.com/isikamonica-lgtm/chiro/issues/2) · [Catalogue #3](https://github.com/isikamonica-lgtm/chiro/issues/3)
- [ ] **Backend B** supplies examples for cart updates, checkout success and stock conflicts, and delivery updates. Both frontend owners agree on the buyer-visible status labels. [Cart and checkout #4](https://github.com/isikamonica-lgtm/chiro/issues/4) · [Delivery #5](https://github.com/isikamonica-lgtm/chiro/issues/5)
- [ ] **Integrator** agrees with both frontend owners on demo accounts, test data, and when the first preview build will be available.

**Done when** both frontend owners can use the same IDs, payload examples, and order statuses in their screens. Use fixtures behind the same data interface while an endpoint is still in progress.

## 2. Build the shared frontend foundation

- [ ] Add vendor, rider, and admin layouts in `src/layouts/` as those workspaces take shape. Register their route groups in `App.tsx`. Give the homepage its own layout and share the navigation where appropriate.
- [ ] Implement shared sign-in and session handling in `src/features/` with API calls through `src/lib/`. Protect workspaces by role and return shoppers to their intended page after sign-in. The API enforces access to individual accounts, shops, orders and deliveries.
- [ ] Reuse shadcn primitives from `src/components/ui/` and put cross-role interface components in `src/components/shared/`. Support light and dark themes, keyboard access, and clear loading, error, and empty states.
- [ ] Keep route-specific components in the owning area's page folders. Remove a folder's `.gitkeep` when its first source file is added.

**Done when** public pages can be opened while signed out, a signed-in user reaches the correct workspace, and an account with the wrong role sees an access-denied state.

## 3. Build shopper pages · Frontend A

- [ ] **Home and discovery** · Build `/`, `/products`, `/products/:productId`, and the public shop page at `/vendors/:vendorId`. Wire the homepage category banners to filtered results. Use real listings when connected. Recent Finds shows labelled sample products before the first view, then switches to browsing history.
- [ ] **Location and accounts** · Add manual area selection to the header first, then connect nearby search and the option to widen beyond about 3 km. Add device location with a manual fallback. Build `/sign-in`, `/sign-up`, and `/account`, then verify the shopper returns to the original page after sign-in.
- [ ] **Cart and order pages** · Connect **Add to cart** on product details, then build `/cart` with vendor groups and quantity controls. Build `/checkout` and verify a stock conflict leaves the cart available for correction. Use the order returned by checkout to open `/account/orders/:orderId`. Add the history page at `/account/orders` once the detail page can show one order reference with separate vendor statuses.
- [ ] **Homepage handoffs** · Connect **Sell on Chiro** to `/sell`. Keep **Find services**, **Hire a tasker**, and **Become a tasker** informational until the team assigns ownership and confirms the booking and registration scope.

**Done when** a shopper can choose a location after declining device access, widen a search to include a result outside 3 km, and see **Delivered** for one vendor and **Preparing** for another under the same order. [Shopper #7](https://github.com/isikamonica-lgtm/chiro/issues/7) · [Checkout and tracking #8](https://github.com/isikamonica-lgtm/chiro/issues/8)

## 4. Build vendor and admin pages · Frontend B

- [ ] **Vendor application and admin review** · Build the form and status at `/sell`, then build the matching review list and detail under `/admin/vendors`. Verify that approval unlocks `/seller` and a pending application keeps access restricted.
- [ ] **Vendor catalogue and orders** · Under `/seller`, build the product list and product editor first. Verify a published item appears in the shopper catalogue. Add the vendor order list, detail and **Ready for pickup** action. Connect basic monthly product performance after verifying a completed order.
- [ ] **Admin order management** · Build the admin order list and detail, then add manual rider assignment to the relevant vendor's fulfilment. Build category and user management under `/admin`.
- [ ] Use the common status labels for order preparation, readiness, and delivery. Show permission or request errors with a way to recover where applicable.

**Done when** an applicant can see their review status, an approved vendor can publish a product and mark their items ready, and an admin can assign a rider from the order detail. [Vendor and admin #9](https://github.com/isikamonica-lgtm/chiro/issues/9)

## 5. Build the rider workspace · Frontend B

- [ ] Build the assigned list at `/rider/deliveries` first, then link a list item to `/rider/deliveries/:deliveryId`. Show pickup, drop-off, and handoff details from the same assignment created in the admin workspace.
- [ ] Let the rider record **Picked up** and then **Delivered**. Keep the last confirmed status visible and offer a retry if the update fails. The current MVP uses manual assignment.

**Done when** an assigned rider can complete the delivery, an unassigned rider cannot access it, and the buyer sees the update against the correct vendor. [Rider workspace #10](https://github.com/isikamonica-lgtm/chiro/issues/10)

## 6. Integrate, verify, and rehearse · All five teammates

- [ ] Capture each issue's working flow and one relevant failure or permission case in its PR. From `web/`, run `npm run lint` and `npm run build`.
- [ ] On the deployed site, test desktop and mobile layouts in both themes, refresh a nested page, and check signed-out and wrong-role access to protected routes.
- [ ] Rehearse together. An admin approves a vendor, the vendor publishes an in-stock product, the shopper finds nearby stock and orders from two vendors, the admin assigns a rider, and the buyer sees one fulfilment delivered while the other is still preparing.
- [ ] The Integrator records the tested build, deployed URLs, and known limitations for the PLP submission. [Release #11](https://github.com/isikamonica-lgtm/chiro/issues/11)

## Suggested checkpoints

| Date | Target |
| --- | --- |
| **3 December** | Agree on route and data contracts. Start the shared layout, homepage and workspace screens in parallel. |
| **4 December** | Connect the primary endpoints and run the two-vendor checkout and delivery flow together. |
| **5 December** | Verify the deployed build, fix demo blockers, rehearse and submit by **11:59 p.m. EAT**. |
