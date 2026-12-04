# Chiro brand and sitemap

**Proposed direction for the PLP hackathon**

Chiro is where shoppers find products from nearby businesses. The storefront should feel like a well-organised local market. Shoppers should be able to see who sells an item, where the seller is, and what the item costs before opening the listing.

**Storefront headline.** Shop closer to home.  
**Supporting line.** Find products from sellers in your area.  
**Primary action.** Browse nearby  
**Vendor entry.** Sell on Chiro

The project tagline, *Step Forward Towards Community Growth*, fits the pitch and project materials. The storefront uses shorter copy that tells shoppers what they can do.

## Logo

![Chiro logo](chiro-logo.svg)

The open **C** holds a woven kiondo, connecting Chiro’s name with the marketplace. Use the [horizontal logo](chiro-logo.svg) in the main navigation and the [standalone mark](chiro-mark.svg) for favicons and compact placements. See the [brand kit](brand-kit.md) for all logo variants, placement rules and channel guidance.

## Colour

| Token | Value | Application |
| --- | --- | --- |
| Forest | `#164A3B` | Logo, primary buttons, links and selected controls |
| Market Paper | `#FAF6ED` | Storefront background and reversed logotype |
| White | `#FFFFFF` | Forms, dashboard surfaces and cards |
| Ink | `#202C26` | Body copy, prices and table text |
| Muted Ink | `#536459` | Vendor, location and other supporting information |
| Clay | `#A63D29` | Primary kiondo, occasional accent and clearly labelled negative states |
| Peach | `#F5B69D` | Secondary filled accents and the reversed kiondo |
| Sage | `#E2EBDA` | Locality cues and selected filter backgrounds |
| Border | `#DADDD4` | Subtle dividers and card borders |
| Control Border | `#75877D` | Required field boundaries on light surfaces |

Use white on Forest for primary actions, Ink on Peach, and Forest on Sage. Use Forest for keyboard focus on light surfaces and Market Paper on dark surfaces. Keep availability and order status in text, with colour and icons as supporting cues.

## Typography

| Use | Family | Size / line height | Weight |
| --- | --- | --- | --- |
| Storefront headline | Bricolage Grotesque | 36–56 / 1.05 | 700 |
| Page heading | Bricolage Grotesque | 28–36 / 1.15 | 700 |
| Section heading | Bricolage Grotesque | 22–28 / 1.2 | 650–700 |
| Body, forms and navigation | DM Sans | 16 / 1.5 | 400–600 |
| Product name and price | DM Sans | 16–18 / 1.35 | 650–700 |
| Vendor, locality and table metadata | DM Sans | 14 / 1.4 | 400–500 |

Use a system sans-serif fallback. Use tabular numerals for aligned price and stock columns. Display the purchasing unit with the amount, such as **KSh 120 / kg**.

## Interface direction

- Put the location selector and search in the marketplace header. On mobile, keep search full width and offer location, category and price controls close to the results.
- Start with **Near you** and follow with **From other areas**. Use locality names when exact distance is unavailable. When no local results match, keep the location visible and offer listings from other areas.
- Product cards show a real product photo, name, amount and unit, vendor, locality and stock state. Use consistent 4:3 image crops and natural lighting. Keep the catalogue open to agriculture, retail and artisan goods.
- Use an 8 px spacing grid, 12 px card corners and 44 px touch targets as starting points. Keep vendor and admin views focused on inventory, orders and review tasks.
- Walk through loading, empty results, sold-out items, pending vendor approval and order confirmation in the prototype. Preserve the cart and the selected location when shoppers sign in.

## MVP sitemap

Routes below are proposals for the prototype. Start the demo on the marketplace, using Nakuru as a sample location.

### Marketplace and shopper account

| Page | Route | Job |
| --- | --- | --- |
| Marketplace home | `/` | Choose a location, search, browse categories and see nearby products. |
| Browse and search | `/products` | Refine results by query, category or price. Nearby results come first. |
| Product details | `/products/:productId` | Check unit price, vendor, locality, availability and fulfilment options. Add to cart. |
| Vendor storefront | `/vendors/:vendorId` | View an approved seller’s profile and catalogue. |
| Cart | `/cart` | Review items by vendor and update quantities. |
| Checkout | `/checkout` | Place one order across vendors. Show delivery availability and explain that timing can vary by vendor. |
| Order history | `/account/orders` | Find orders and current statuses. |
| Order details | `/account/orders/:orderId` | Show one order reference and a separate preparation and delivery timeline for each vendor. |
| Profile and location | `/account` | Edit account details and the saved browsing location. |
| Sign in and create account | `/sign-in`, `/sign-up` | Authenticate and return to the page or checkout in progress. |

**Guest journey.** Browse as a guest. Sign in to submit an order or view account pages. Location choice is a shared control and search and categories use the same browse page.

### Vendor portal

| Page | Route | Job |
| --- | --- | --- |
| Vendor application and status | `/sell` | Submit business details and see the review outcome. |
| Overview | `/seller` | See open orders, low stock and basic sales or demand summaries. |
| Products | `/seller/products`, `/seller/products/new`, `/seller/products/:productId/edit` | Create and edit listings, adjust stock and manage visibility. |
| Orders | `/seller/orders`, `/seller/orders/:orderId` | Review the vendor's own items, update preparation and mark items ready for pickup. |
| Business profile | `/seller/profile` | Update shop details, location and available fulfilment options. |

### Rider portal

| Page | Route | Job |
| --- | --- | --- |
| Assigned deliveries | `/rider/deliveries` | See deliveries assigned to the rider. |
| Delivery details | `/rider/deliveries/:deliveryId` | View pickup and drop-off details and record pickup and delivery progress. |

### Admin portal

| Page | Route | Job |
| --- | --- | --- |
| Overview | `/admin` | See pending vendor reviews and marketplace activity. |
| Vendor review | `/admin/vendors`, `/admin/vendors/:vendorId` | Approve or decline applications and manage vendors. |
| Categories | `/admin/categories` | Maintain the shared catalogue taxonomy. |
| Marketplace oversight | `/admin/users`, `/admin/products`, `/admin/orders` | Manage user records and review listings and orders. |
| Order and delivery management | `/admin/orders/:orderId` | Review fulfilment by vendor and manually assign or reassign riders in the proposed MVP workflow. |

**Access.** Shoppers see their own orders. Approved vendors manage their own catalogue and order items. Riders see their assigned deliveries. Administrators handle vendor approval and marketplace oversight.

## Prototype priorities

1. **Shopper.** Choose Nakuru → add items from two vendors → check out once → track progress by vendor.
2. **Vendor.** Apply → receive approval → publish a product → prepare the order items and mark them ready.
3. **Admin.** Approve the vendor and assign a rider to a delivery.
4. **Rider.** Open an assigned delivery → collect the items → update pickup and delivery status.

Automatic rider assignment, online payments, delivery scheduling, reviews, expanded notifications and advanced analytics are later-phase features. The MVP uses manual assignment and shows delivery status in the order details.
