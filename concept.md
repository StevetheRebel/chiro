# Chiro Project Concept

*Step Forward Towards Community Growth*

Chiro is a local-first digital marketplace for the PLP hackathon. A five-person team is building it to help buyers find and buy goods from nearby farmers, small-scale traders, artisans and other local businesses. Rider delivery could also create paid delivery opportunities for local boda boda riders.

## Problem

Local businesses often lack a shared online storefront where nearby customers can discover their products. Consumers who cannot easily compare local options may buy from farther away without knowing what is available in their community. Vendors also have limited visibility into which products are in demand.

## Proposed solution

Chiro uses the buyer's chosen browsing location to find shops in the area where they normally walk or make short trips. Nearby businesses appear first, and buyers can widen the search. Vendors publish products, prepare orders and review monthly product performance. For rider delivery, a local rider collects the prepared order and takes it to the buyer.

**Vision.** Build connected, economically empowered and sustainable communities through accessible digital commerce.

**Mission.** Connect local producers and businesses with consumers, make local products easier to buy and support sustainable economic growth in communities.

## Who uses Chiro

| Role | What they do |
| --- | --- |
| Buyers | Choose where to browse, see nearby results first, widen the search, compare listings, check out with products from multiple vendors and track each part of their order. |
| Vendors and producers | Apply with business, location and offering details. Once approved, publish products, manage their own prices and stock, prepare their own orders and view monthly performance for their catalogue. |
| Riders | Receive information about orders assigned to them, collect prepared orders from vendors, deliver to buyers and update the delivery status. |
| Administrators | Review and approve vendor applications, manage users and categories, monitor products and orders, handle reports and review marketplace activity. Manual rider assignment through the admin order view is the proposed MVP workflow. |

## What counts as nearby

- **Distance.** Use approximately **3 km around the buyer's selected browsing point** as the starting definition. The proposed first implementation measures straight-line distance between that point and the shop. Show matching shops inside the radius first, with an option to show results outside it. A shop across a ward boundary can still be nearby.
- **Travel time.** The intended experience is a trip within the buyer's usual vicinity, roughly 15 minutes at most. Straight-line distance is an approximation. Decide whether to introduce a travel-time rule and which mode it uses before displaying a time-based claim.
- **Choosing a location.** Let buyers select or edit their browsing area. **Use my location** can request device coordinates and suggest the county, sub-county, ward and locality where the data supports it. The buyer can review and correct the suggestions. Allow manual location selection when permission is denied, the GPS result is inaccurate or an area name cannot be resolved.
- **Discovery and delivery locations.** Use a shop's location and the buyer's chosen browsing point for discovery. Ask for the actual delivery destination at checkout when needed. Proximity for browsing and a rider's delivery coverage are separate decisions.

Implementation will need a reverse-geocoding service or boundary lookup for administrative names. Check coverage for the pilot area and test the manual fallback before relying on automatic ward or sub-county suggestions. [Browser geolocation](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) · [Kenya county planning guidelines](https://www.planning.go.ke/wp-content/uploads/2022/08/3rd-Gen_CIDP_Guidelines_Final_August_2022.pdf#page=23)

## How an order works

1. The vendor applies and describes what the business will offer and where it operates. An admin reviews the application. Approval enables the vendor to publish products.
2. The buyer confirms a browsing location. Chiro prioritises matching products from nearby shops and lets the buyer widen the search.
3. The buyer reviews products grouped by vendor and submits **one checkout**. For delivery, the buyer confirms the drop-off details. Checkout explains that preparation times and pickup distances can lead to different arrival times.
4. Each vendor receives only their part of the order, prepares it and marks it ready for pickup.
5. For rider delivery, a rider is assigned manually in the MVP. The rider receives the pickup and drop-off details, collects the prepared items and marks them picked up and then delivered. Where the vendor offers collection, the buyer can collect those items.
6. The buyer sees one order confirmation with progress for each vendor. A vendor can use monthly product performance to plan stock and production.

### Order, delivery and stock rules

- **Multi-vendor checkout.** The proposed model is one buyer-facing order with a separate fulfilment record for each vendor. Each vendor has its own preparation and pickup progress. One part of an order can be delivered while another is still being prepared.
- **Delivery timing and coverage.** Check delivery availability from each shop to the confirmed drop-off point. Use vendor preparation time and pickup-to-drop-off travel distance when planning the delivery. Show different arrival estimates where reliable estimates are available. The 3 km browsing radius measures discovery proximity.
- **Delivery statuses.** Placed → Preparing → Ready for pickup → Picked up → Delivered. The vendor updates preparation and readiness for their own items. The assigned rider updates pickup and delivery. Buyer collection has its own completion step. Use the pickup-to-delivery progress model from the team's earlier delivery project as a reference.
- **Checkout and stock.** The proposed stock rule is to recheck availability for all items on submission and reserve stock for each vendor's items on acceptance. Release the reservation for any cancelled items that have yet to be fulfilled. Confirm whether a checkout with an unavailable item must be corrected before submission or can proceed with the other vendors.
- **Delivery access.** Give the assigned rider the pickup point, drop-off point, handoff instructions and contact details needed for that delivery. Buyers can see their own orders and vendors can see orders for their own shops.
- **Monthly reporting.** Start with completed order counts and units sold by product. Use these to show the vendor's best-performing products for the month. Keep pending and cancelled orders out of the completed figures.

## Hackathon MVP

- Registration, login, user profiles, location selection and role-based access.
- Vendor registration, profiles, administrator approval and catalogue management.
- Product listings with images, descriptions, categories, prices, stock and availability.
- Local-first ordering of search results, category and price filters, and access to listings from farther away.
- Cart quantity updates, multi-vendor checkout, order history and progress by vendor.
- Manual rider assignment and pickup-to-delivery progress for assigned orders. The MVP assumes early orders will be spaced out enough for manual assignment.
- A vendor dashboard with basic sales and demand indicators, such as most purchased products and sales volumes.
- An admin dashboard for managing users, vendors and categories and monitoring products, orders and marketplace activity.

### Acceptance scenario

An admin approves a vendor, and the vendor publishes an in-stock product. A buyer can select a location manually or confirm a location suggestion. For a search with matching listings at 2 km and 4 km, the nearer listing appears in nearby results and the farther listing remains available when the buyer expands the search. The buyer checks out once with items from two vendors. Each vendor sees their own items. One vendor marks their items ready while the other is still preparing. A manually assigned rider sees the first delivery and marks it picked up and delivered. The buyer sees those updates alongside the other vendor's preparation status, and the fulfilled items appear in the first vendor's monthly figures.

### Decisions before implementation

- Who onboards riders, who owns the manual assignment queue, and what happens when a rider declines or cannot complete a delivery.
- How delivery coverage, fees and estimates are set, and when one rider can collect from multiple shops on the same trip.
- Whether an unavailable item blocks the whole checkout and who can cancel each part of an order. Define how failed deliveries, cancellations and returns affect stock.
- Which data source can suggest county, sub-county, ward and locality in the pilot area, and how to handle a manually selected area that is too broad for accurate distance ranking.
- Whether service providers should appear in discovery only or whether buyers should also be able to book services. The order, stock and rider flow above covers physical goods.

## Later phases

- Advanced sales analytics and demand visualisation.
- Product reviews, ratings and stronger vendor verification.
- Automatic rider assignment based on rider availability, vendor readiness and travel distance. Delivery and collection scheduling, payment gateway integration and expanded order notifications.
- More detailed geographic filters and partnerships with vendors and organisations working on sustainable production and consumption.

## Proposed architecture and team

The frontend covers the marketplace, authentication, cart and checkout, buyer order tracking, vendor and admin dashboards, and a rider view for assigned deliveries. The backend handles permissions, catalogue and inventory management, location-based ranking, cart and order processing, delivery assignments and reporting. The proposed data model links each checkout to its vendor fulfilments, items and delivery assignments so each vendor's progress can be tracked independently.

| Team area | Members | Responsibilities |
| --- | ---: | --- |
| Frontend | 2 | Marketplace, dashboards and frontend API integration |
| Backend | 2 | Database, APIs, authentication and business logic |
| Integration and project coordination | 1 | API documentation, integration, testing coordination and demo preparation |

All five members participate in planning, code review, testing and major project decisions.

## Product principles

- Give nearby products priority and keep listings from other areas accessible.
- Make the interface responsive and easy to use, including for small vendors joining the marketplace.
- Show prices, availability and vendor details clearly.
- Support expansion from neighbourhoods and towns to counties and other regions.
- Use sales and demand data to help vendors plan inventory and production. Use evidence for any claims about environmental impact.

## Sustainable Development Goals

| Goal | Intended contribution |
| --- | --- |
| SDG 8 • Decent Work and Economic Growth | Improve small vendors' visibility and access to customers and create potential paid trips for local boda boda riders. |
| SDG 11 • Sustainable Cities and Communities | Strengthen local trade and make nearby suppliers easier to discover. |
| SDG 12 • Responsible Consumption and Production | Help shoppers find local alternatives and give vendors demand data for stocking and production. |
| SDG 17 • Partnerships for the Goals | Create opportunities to work with cooperatives, producer groups and community organisations. |
