# Chiro frontend build log

Use this log to record build decisions, errors, fixes, and workarounds that may affect another teammate or a future pull request. Link to the relevant issue or PR when available. Keep unresolved questions visible until the team records an outcome.

## Entries

### 2026-12-04 · Saved address preview

- **Checkout** Preselect the default saved address. Let shoppers choose another, add an address for one order, optionally save it, or make it the default. The first saved address becomes the default.
- **Storage** The preview address book is stored in this browser. Replace it with user-owned API records when sign-in and account creation are connected. Account setup will save the first address through that shared contract.
- **Order snapshot** Review the selected recipient, phone, address and instructions as a copy for this checkout. The live API must preserve the submitted address on the order and support recipient and instructions fields.

### 2026-12-04 · Checkout preview

- **Flow** Proceed to checkout opens /checkout. Collect delivery phone, address and optional instructions, then review those details with items grouped by shop. Reuse cart selections and calculated prices.
- **Validation** Require phone and address, enforce the API field lengths, and flag stock conflicts with a link back to the editable cart. Keep the cart intact during review.
- **Handoff** The merged API accepts deliveryAddress and deliveryPhone. Optional instructions still need a backend field. Fees, coverage, pickup availability and payment methods need confirmed contracts. The Place order action stays unavailable until sign-in and the live cart are connected.

### 2026-12-04 · Cart preview

- **Shopper flow** Add a selected product size and quantity from the product page. Support editing, removal, a calculated subtotal, and an empty state. Keep the cart in local storage so it survives a refresh.
- **Cart feedback** Confirm each successful add or increase in saved quantity with a pill toast reading Product added to cart. The navigation badge counts units and updates after adding, editing, or removing items.
- **Card cart actions** Product cards add one unit of the displayed size using the shared cart. Show the first size and its price for listings with options, and stop further additions at the stock or seller limit. Use the global toast and cart count for feedback.
- **Catalogue availability** Exclude sold-out products from catalogue results before sorting and pagination. Products with size options remain discoverable while at least one size is available.
- **Persistent navigation** Keep the browse and cart headers at the top during scrolling. Browse pages offer category access, search and the cart badge. The cart header offers Shop products and the live cart badge. The desktop summary sits below the sticky header. A shared pill toast confirms both successful adds and line removals, including removal by reducing a product quantity to zero.
- **Already in the cart** Add to cart adds one of the selected size. The button area then becomes compact plus and minus controls with an items-added count, editing that saved line directly. Reducing to zero removes the line. Switching sizes shows the separate line for the new selection and keeps existing sizes in the cart.
- **Cart layout** Show one list with aligned product, quantity, total and remove columns from tablet widths. Show vendor fulfilment details at checkout when shoppers choose delivery or pickup. The order summary sticks beside the list on desktop and stops at the bottom of the cart area. On smaller screens, the bottom summary keeps the subtotal and checkout action visible, with an expandable item and delivery breakdown.
- **Recently viewed** Show up to four products from browsing history in a full-width row below the cart and summary. Link to the full history and hide the section until the shopper has opened a product.
- **Cart footer** Reuse the shared marketplace footer below the cart and browsing history. Keep it outside the cart container so the mobile summary clears the footer.
- **Stock preview** Merge repeat adds for the same size. Keep different sizes on separate lines. Check shared gram or millilitre limits across loose sizes, and use each pack's own stock limit for packaged goods.
- **API handoff** The merged Cart API accepts a numeric product ID and quantity, with one line per product. The preview catalogue uses sample listings and separate size IDs. Confirm the live catalogue, size-aware payload and line identity, and shopper session before wiring live checkout.

### 2026-12-04 · Product detail preview

- **Layout** Use the shared browse header and footer. Place the product photo beside the buying details on desktop and above them on phones. Reuse the catalogue image crops and KSh price styling.
- **Media** Reserve a thumbnail rail for up to six ordered images or videos. Use the existing product image as the fallback and show one thumbnail until the catalogue supplies extra media. Videos have player controls and can supply a poster and captions.
- **Navigation** Record viewed products in Recent Finds. Keep the listing query, filters, sort and page available through Back to results. Use the selected product's category for breadcrumb links.
- **Product information** Open Description by default, with Reviews and Store profile alongside it. Display sample rating summaries and the known seller details. The quantity control recalculates the preview subtotal. Enable Add to cart when the cart API is connected.
- **Quantity handoff** Clamp the editable quantity to the lower of the available stock and the vendor's limit. The control enforces this ceiling without a separate label. Preview listings with neither value allow one item. Expose `availableQuantity` and an optional positive `maxPerOrder` in the product response. Cart add and update should validate the total product quantity across the cart, and checkout should recheck that quantity and stock before confirming the order.
- **Selling units** Show the seller's options in a Size row above the whole-number Quantity control. Loose weights and volumes use integer grams or millilitres for stock, size options and limits. The page derives each size's price from the per-kg or per-litre rate. Pack variants use separate IDs, prices, and whole-pack stock.
- **Cart handoff** Submit the selected measure size in grams or millilitres or the selected pack ID, together with the count. The API should validate the selection, reprice it, and check shared stock and seller limits across measured sizes. The preview calculates the subtotal locally.
- **Inventory walkthrough** Open the first Shop page to find Loose rice for weight, Drinking water by the litre for refills, Packed rice for bag sizes with sale prices, and Bottled water multipack for bottle-size and count combinations. Countertop blender has five photos and a silent video in the thumbnail rail. Mixed produce box shows a fully sold-out product.
- **Reviews preview** Use the average rating and five-star breakdown above the review list. Support newest-first sorting and text, photo and star filters. Show five reviews per page and reset to the first page after a filter or sort change. Packed rice, Loose rice, Bottled water multipack, Seasonal fruit basket and Countertop blender have fictional reviews showing rating-only entries, written feedback, optional photos and purchased sizes. Other products retain their existing rating summary or an empty state until detailed review data is available.
- **Description preview** Show the overview and highlights alongside a Product details panel on large screens, and stack them on smaller screens. The buying unit follows the selected size. Sample descriptions cover rice, drinking water, a fruit basket and the blender.
- **Store profile preview** Show seller identity, sample approval status, business description and available visit or pickup details. Reuse the catalogue cards for up to four other in-stock listings from the same store and keep catalogue navigation state. The public storefront and vendor ID connection are tracked separately.
- **Store owner introduction** Meet the owner sits directly below the shop header. Use a close-up photo provided by the owner, their public name, and a first-person introduction about what shoppers can expect at the shop. The Corner Grocer fixture uses fictional profile copy and crops the same person shown in the sample storefront photo.
- **Product recommendations** You may also like sits below the detail tabs. Show up to four in-stock matches in the current subcategory. Use the broader category only if there are no subcategory matches. Prioritise other shops within the matching group and point Browse similar products to the same catalogue filter. Four recommendations form a two-by-two grid at tablet widths.
- **Continue shopping** Add two rows of in-stock listings below recommendations, with two columns on phones, three on tablets, and four on desktop. Start with a mix of categories. Exclude the current product and any listings already shown under You may also like.

### 2026-12-03 · Shop footer

- **Layout** Reuse the homepage footer below the Shop catalogue. The mobile filter and sort bar sticks within the catalogue and scrolls away as shoppers enter the footer.
- **Links** Guide links from the Shop footer open their sections on the homepage. Back to top scrolls within the current page.

### 2026-12-03 · Shop pagination

- **Behaviour** Filter and sort the sample catalogue before showing 12 results per page. Keep the page in the URL with the other catalogue settings. Return to the first page when search, filter, or sort settings change.
- **Navigation** Use the shared shadcn pagination component. Return shoppers to the results heading when they select a page, and leave room for mobile's floating filter and sort bar.

### 2026-12-03 · Browse header alignment and mobile search

- **Navigation** Attach the Products and Services browse menu to the bottom of the header. Span the viewport with its surface and align the menu contents to the header gutters.
- **Search** Reuse the homepage search modal on browse pages below `sm`. Put the trigger immediately before Cart and send searches to the current product, service, or errand route.

### 2026-12-03 · Shop filters and sorting

- **Controls** Use the shadcn Checkbox for categories, review rating bands, and promotions, the two-thumb Slider for KSh budgets, and Select for desktop sorting.
- **Mobile** Keep Filters and Sort by in a floating bottom bar below `lg`. Each opens a separate modal sheet above the catalogue, without shifting the product grid. Leave space below the last product row for the bar.
- **Refinement** Let shoppers collapse Categories, Review rating, and Promotions with selections intact. Pair the slider with minimum and maximum KSh fields and show the rating bands as stars with text labels for assistive technology.
- **Sidebar** Open Categories and show Price range on load. Start Review rating and Promotions collapsed. Keep the sidebar sticky at the `lg` breakpoint and above, with the scrollbar hidden while tall filter groups remain scrollable.
- **Behaviour** Match any selected option within a filter group and apply all groups together. Keep filters and sort order in the URL and preserve them when searching from the listing.
- **Sample data** New and Best seller use explicit sample flags. Newest first orders products with sample dates before undated listings. On sale uses a previous price higher than the current price.

### 2026-12-03 · Shop page hero

- **Design** Place a full-width market photograph directly below the browse header on `/products`. Render the centred Shop heading as text above the photograph. Keep the hero shorter and crop towards the produce on phones.
- **Asset** Generate a text-free market scene for the Shop banner and export it as WebP. Keep the catalogue results inside the shared content width.

### 2026-12-03 · Mobile homepage navigation

- **Design** Below the `sm` breakpoint, use one main header row with the browse hamburger and Chiro wordmark on the left and search and cart icons on the right.
- **Behaviour** Place Shop products, Find services, Hire a tasker, and Sell on Chiro above the product categories. The homepage quick links replace the Products and Services toggle and View all link in this menu. Open product search in a modal and close it after submission.
- **Spacing** Align the quick-link grid and category list to the same side insets and keep a compact gap between them.

### 2026-12-03 · Marketplace footer

- **Design** Use the dark footer from the homepage reference, with the reversed wordmark, Explore, Work with Chiro, Help & support, and a Back to top link.
- **Content** Route to the existing marketplace pages and guide sections. Mark M-Pesa as planned. Show the social channels and policies as pending until official destinations are confirmed.
- **Footer icons** List M-Pesa, Airtel Money, Visa, Mastercard and payment on delivery as planned. Show Instagram, Facebook, X, TikTok, YouTube and LinkedIn as non-interactive icons until profile URLs are confirmed. Logo sources are [Tuma’s Airtel Money asset](https://tuma.co.ke/logos/airtel_money.png), [Visa on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Visa_2021.svg), [Mastercard on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mastercard_2019_logo.svg) and [Simple Icons](https://simpleicons.org/) for the social marks.

### 2026-12-03 · Homepage introduction above the footer

- **Decision** After the errands and vendor callouts, add a long-form marketplace guide covering Chiro's community-first mission, product categories, services and errands, nearby search, multi-vendor orders, delivery, vendor onboarding and common questions. Describe the intended workflows and identify what is currently available in the preview.
- **Design** On extra-large screens, centre the standalone Chiro kiondo mark in a wide column to the right of the guide heading and introductory paragraphs. Use the cream brand surface behind the mark in dark mode.
- **Responsive layout** Keep the introduction visible through `lg` and put the rest of the guide behind a centred Read more button. Fade the end of the introduction while collapsed. Footer links and direct URLs to sections inside the guide reveal their target. Show the full guide at `xl` and above.

### 2026-12-03 · Errand and vendor calls to action

- **Design** Place the two callouts after Featured Products. Reuse the tasker and vendor cutouts from the homepage PDF, one shared callout component, and the shared Button.
- **Routing** Explore errands opens `/errands`. How to sell on Chiro opens `/sell`. The seller callout also replaces the temporary mobile seller link.

### 2026-12-03 · Featured category carousels

- **Design** Reuse ProductCard and Button inside a category carousel. Show four cards at a time from the tablet breakpoint and two on phones.
- **Motion** Advance one product every 30 seconds. Follow the last product with the first so the visible row continues through the loop one card at a time. Pause on hover or keyboard focus. Disable autoplay when reduced motion is on.
- **Controls** Use native Previous and Next buttons positioned over the edges so the product row can use the full width. Each button stays translucent until it is hovered or focused.
- **Data** Groceries & Produce, Household Essentials, and Water & Drinks are demo categories with ten sample products each. Grocery photos are reused. Household and drink cards use an AI-generated category photo sheet. The backend still needs to supply the real ranking and listings.

### 2026-12-03 · Homepage category banners

- **Design** Place Groceries & Produce and Electronics & Appliances below Recent Finds. Reuse the banana plant and blender cutouts from the homepage PDF and use the same CategoryBanner and Button components for both.
- **Routing** Both banners use the same category slugs as the browse menu. The electronics destination includes a sample blender until catalogue data is connected.

### 2026-12-03 · Shared shopper buttons

- **Decision** Use the shared shadcn Button for the hero CTA, Recent Finds action, and product cart control. Use variants for common colours and tap targets, and preserve link semantics for navigation.

### 2026-12-03 · Your Recent Finds

- **Decision** Use one ProductCard component in the homepage history and the product catalogue. Keep product identity, price, vendor, locality, availability, and imagery in the card's data.
- **History** Store up to 12 visited product IDs in the browser. Show the latest four entries on the homepage. Before someone opens a product, label the fallback cards as sample products.
- **Design** Use inset rounded photos, compact rating and price rows, and a dark See all pill. See all opens the catalogue for sample products and the full history once a product has been viewed. Ratings and previous prices are sample values. The cart control is disabled until the cart is wired.
- **Backend handoff** The catalogue and minimal product detail pages use sample listings while the product API is pending. Use API-backed IDs and product details when the catalogue connects.

### 2026-12-03 · Sticky homepage navigation

- **Decision** Let the shopping helpline and utility links scroll away. Keep the homepage logo, search, cart, and marketplace links at the top as the page scrolls.
- **Interaction** Keep the categories overlay above the homepage content at any scroll position. Give the skip link room to land below the sticky header.

### 2026-12-03 · Background hero and stable category overlay

- **Layout** The homepage hero occupies the same width whether categories are open or closed. The category list and previews open as an overlay.
- **Design** Use the vendor photo as the hero background. On desktop, the curved inset gives the three marketplace cards a place along the lower edge. On smaller screens, the cards follow the hero in the regular page flow.
- **Frame** Clip the desktop photo and its tint to a single curved outline. Align the rise beside the first card and join its two curves with a continuous tangent. The mobile photo uses a rounded rectangular frame.

### 2026-12-03 · Homepage landing section

- **Design** Use the vendor photo from the homepage design PDF. Keep the heading and primary action on the left of the photograph on desktop. Stack the copy and image on smaller screens.
- **Navigation** Show the product category rail by default alongside the desktop hero. Clicking outside closes the active category preview and leaves the rail available. On phones, the categories remain behind the Browse categories control.
- **Links** The three homepage cards lead to Products, Services, and Errands. The catalogue and destination body work remains in the build plan.

### 2026-12-03 · Homepage utility icons

- **Decision** Place the circle-user icon to the right of **Sign in** and the handbag to the right of **My orders**. Keep both link labels visible. Leave **Shopping helpline** as a label until the phone number is confirmed.
- **Verification** Checked the order and visibility of both icons at 320, 390, and 1440 px.

### 2026-12-03 · Errands browse layout

- **Decision** Give **Hire a tasker** the same header and content layout as Products and Services. Keep the entry point on the homepage and omit it from the shared browse menu, which offers only Products and Services.
- **Routing** The header search keeps errand queries on `/errands`. Errand results will be implemented with the page.

### 2026-12-03 · Category data fixture

- **Decision** Load the homepage and browse menu from [one JSON fixture](../src/features/browse/categories.fixture.json). It groups products and services, with a label, slug, and nested subcategories for each category. Descriptions and images are optional.
- **Navigation** Both menus now use the same category list and preview. The homepage opens all product subcategories. The browse menu restores a valid category and subcategory from the current URL.
- **Images** Grocery previews reuse the existing WebP. Its four crops use `image.spritePosition`. Standalone images can use `image.url` alone. A category without a photo uses its available text.
- **Backend handoff** Confirm backend category identifiers, slugs, sort order, and image fields before wiring the endpoint. Map the server response to the same frontend types and preserve category and subcategory query parameters.

### 2026-12-03 · Browse menu and full wordmark

- **Decision** Use the full Chiro wordmark as the home link in destination headers. Products and Services are selected inside the browse menu beside that link.
- **Layout** Keep the menu, wordmark, scoped search, and cart on one row, including on phones. Scale the full wordmark down for compact widths.
- **Layout** The open browse menu spans the viewport below the header. Keep Products and Services at the top and use the homepage category styling. On desktop the subcategories appear alongside the category list. On phones they expand inline.
- **Layout and motion** Reuse the homepage's category preview card and grocery imagery in the browse menu. The Products and Services highlight slides between selections and switches instantly when reduced motion is enabled. Categories without photos can show a text preview.
- **Visual refinement** Align the navigation card with the homepage content width. Use one outer border, a single desktop column divider, and an outlined toggle track with a raised sage selection.
- **Interaction** Choosing Products or Services switches the menu's category list. Expanding a category reveals its subcategories. Selecting a destination closes the menu and includes the selected filters in the URL.
- **Follow-up** Review the initial product and service taxonomy with the team. Category and subcategory slugs use provisional values until the catalogue APIs are connected.

### 2026-12-03 · Homepage and destination headers

- **Decision** Keep the full marketplace header on the homepage. On phones, show **Shop**, **Services**, and **Errands** beneath the category control. The homepage business card provides access to **Sell on Chiro** on small screens.
- **Decision** Products and Services share a browse header with two tabs and search scoped to the active area. Errands and Sell on Chiro use compact flow headers with actions suited to each area.
- **Follow-up** Replace the placeholder page bodies when catalogue, services, errands and vendor application screens are designed.

### 2026-12-03 · Category previews and shopping helpline

- **Decision** Keep **Sign in** in the top-right corner. Put **Shopping helpline** in the same utility bar and add its number when it is confirmed.
- **Interaction** Browse categories closes on outside clicks or Escape. On desktop, Groceries & Produce opens a side panel and hovering or focusing a subcategory changes the preview. On phones, tap the grocery category to show the subcategory links.
- **Layout** The side panel is one card. The subcategory list takes the left third, and the preview uses the remaining two thirds with the photo on the left and the title and description on the right.
- **Routing** Fruits, Vegetables and Pantry staples add a provisional `subcategory` filter to the catalogue URL. The catalogue will apply the filters once its data layer is ready.

### 2026-12-03 · Homepage layout and first navigation pass

- **Decision** The homepage owns its layout from the supplied design reference. The navigation is a shared component. Catalogue and product detail layouts will be designed as those pages are built.
- **Routing** Search and categories use the catalogue URL with `q` and `category` parameters. Category slugs are provisional until the catalogue contract is agreed.
- **Follow-up** Build the homepage-specific category sidebar and content, add location with discovery, and replace the navigation destination placeholders as each page is implemented.

### 2026-12-03 · Frontend folder structure

- **Decision** Keep one React app under `web/`. Group pages by shopper, vendor, rider, admin, and auth. Use layouts for role-specific navigation and keep reusable logic in `features/` or `lib/`.
- **Why** Both frontend owners can build their own pages while sharing the theme, UI components, session, and API client.
- **Handoff** Frontend A owns shopper and auth pages. Frontend B owns the vendor, rider, and admin pages. The public vendor storefront belongs with shopper pages, and the vendor application belongs with vendor pages.

## Entry template

Copy this template into **Entries** and fill in the fields that apply.

```markdown
### YYYY-MM-DD · Short title

- **Area** Page, route, or component affected
- **Related work** Issue or PR link
- **Context** What we needed to decide or what failed
- **Error and reproduction** Error message and steps to reproduce
- **Decision or fix** What we chose or changed and why
- **Verification** How we checked that it works
- **Follow-up** What remains open or needs a team decision
```
