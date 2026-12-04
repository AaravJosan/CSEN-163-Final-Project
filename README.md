# Cellar Deals

Cellar Deals helps SCU students find and reserve discounted food from the Cellar before its
best-by time. The project aims to make affordable food easier to find and help edible food
avoid going unsold.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local URL when the development server starts.

The app is configured to use the project Supabase instance by default. To use a different
Supabase project, copy `.env.example` to `.env.local` and set:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

Use only a Supabase publishable key in this browser app. Never put a secret key in
`VITE_*` variables or client-side code.

## Supabase setup

The database schema and demo inventory are defined in
[`supabase/migrations/20261116000000_cellar_deals.sql`](./supabase/migrations/20261116000000_cellar_deals.sql).
For a new Supabase project, run this SQL file once in the Supabase SQL Editor. It creates
the product, profile, and order tables, access policies, database functions, and sample
products.

Sign-in uses Google OAuth through Supabase Auth and is restricted to `@scu.edu` accounts.
For a separate Supabase project, configure the Google provider and allow the app's local
and deployed sign-in callback URLs in Supabase Auth settings. Staff permissions are
controlled by the `is_staff` field in `profiles`.

## What the app includes

- Browse current deals, search products, filter by category or price, and sort by best-by
  time, price, or name.
- View product descriptions, prices, best-by times, stock, and allergen information.
- Reserve items using dining points and select a pickup window that fits the items'
  best-by times.
- View order status, cancel eligible orders, and buy available items again.
- Manage dining points and account details.
- Staff tools for inventory management, product editing, and incoming-order updates.
- Help and FAQ content at `/help`.
- A future-technology page at `/future-tech` describing AI-based demand forecasting as a
  research idea, not a feature currently implemented.

The deals homepage also explains how reserving discounted food can help reduce campus
food waste.

## Data and behavior

Products, profiles, dining-point balances, and orders are stored in Supabase. Checkout,
refunds, stock changes, and order status changes are handled by database functions. Row
Level Security policies control which records students and staff can access. Product and
order updates are refreshed in the app in real time.

The shopping cart is stored in the browser's `localStorage` for the signed-in account.
Dining points are an in-app project balance; the app does not process external payments.

## Development commands

```sh
npm run dev      # start the local Vite server
npm run build    # create a production build in dist/
npm run preview  # preview the production build locally
```

The GitHub Actions workflow deploys the site to GitHub Pages when changes are pushed to
`main` (and can also be started manually).

## Technology

- React, JavaScript, and CSS
- Vite
- Supabase Auth, Postgres, Realtime, and database functions
- React Router
- Figma for wireframes and prototypes
