# Chiro frontend build log

Use this log to record build decisions, errors, fixes, and workarounds that may affect another teammate or a future pull request. Link to the relevant issue or PR when available. Keep unresolved questions visible until the team records an outcome.

## Entries

### 2026-12-03 · Mobile homepage navigation

- **Design** Below the `sm` breakpoint, use one main header row with the browse hamburger and Chiro wordmark on the left and search and cart icons on the right.
- **Behaviour** Reuse the Products and Services category menu with homepage links for products, services, errands and selling. Open the existing product search form in a modal and close it after submission.
- **Spacing** Align the quick-link grid and category list to the same side insets. Use one divider between tiles and a compact gap before the Products and Services toggle.

### 2026-12-03 · Sticky homepage navigation

- **Decision** Let the shopping helpline and utility links scroll away. Keep the homepage logo, search, cart, and marketplace links at the top as the page scrolls.
- **Interaction** Keep the categories overlay above the homepage content at any scroll position. Give the skip link room to land below the sticky header.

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
