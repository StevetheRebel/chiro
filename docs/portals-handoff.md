# Portal handoff reference

These are the original notes supplied with the portal preview. The ZIP-copy steps are historical; use the root README to run the merged repository.

```text
CHIRO PORTAL UPDATES

These are source files to merge into your existing Chiro repository. They do not include node_modules, .git, or replace the rest of your project.

HOW TO APPLY
1. Extract this ZIP.
2. Copy the web folder inside the ZIP into your existing chiro project folder.
3. When Windows asks, choose Merge folders and Replace files for the included files.
4. Keep your existing web/public folder. The portal header uses your existing /public/chiro-logo.svg logo and the vendor catalogue uses the product image assets already in /public.
5. Open a terminal in your existing chiro/web folder and run:

   npm install
   npm run dev

LOCAL ROUTES
- Admin:   http://localhost:5173/admin
- Vendor:  http://localhost:5173/vendor
- Products: http://localhost:5173/vendor/products
- Insights: http://localhost:5173/vendor/insights
- Tasker:  http://localhost:5173/tasker
- Available tasks: http://localhost:5173/tasker/tasks
- Delivery history: http://localhost:5173/tasker/history

WHAT CHANGED
- Rider-facing language changed to Tasker.
- Tasker navigation reduced to Overview, Available tasks, and Delivery history.
- Dashboard uses tables and includes previous deliveries.
- Taskers can accept a task, confirm pickup, and mark it delivered.
- Only one active task can be held at a time. Accept buttons are disabled until the active task is completed.
- Task progress and delivery history are saved in browser localStorage for the demo.
- Vendor portal has a product catalogue, stock availability controls, and an Insights page.
- Insights include product performance and sample time-of-day trading recommendations.
- Portal header uses the official Chiro logo asset from your existing project.

IMPORTANT
The portal data and vendor analytics are demo/sample data. localStorage only saves changes in the current browser. Real task assignment, order data, earnings, stock updates, and insights require backend API integration.

VALIDATION
TypeScript check passed with `npx tsc -b`. The production bundler could not complete in this environment because the uploaded node_modules archive is missing the platform-specific Rolldown native binding. On your Windows machine, run `npm install` if needed, then `npm run build`.

```
