# GMIT Residentia — web frontend build spec (React)

References `1-architecture-PRD.md` for schema, RLS, and Edge Function contracts. This doc only covers what's specific to the web client.

## Website architecture blueprint

```
+-----------------------------------------------------------------+
|                    WEBSITE (React, Vite)                        |
|  +--------------+   +----------------+   +--------------------+ |
|  | Student app  |   | Owner portal   |   | Admin panel        | |
|  | Home         |   | Dashboard      |   | Resident directory | |
|  | Listings     |   | Inventory mgr  |   |                     | |
|  | Property det.|   | Mess menu edit |   |                     | |
|  | Booking wiz. |   |                |   |                     | |
|  | My bookings  |   |                |   |                     | |
|  +------+-------+   +-------+--------+   +---------+-----------+ |
|         +--------------------+--------------------+              |
+---------------------------|---------------------------------------+
                             | supabase-js: REST + Realtime + Auth
+---------------------------v---------------------------------------+
|                        SUPABASE (shared with app)                 |
|  Auth (JWT)   |   Postgres + RLS   |   Storage   |  Edge Functions |
+---------------------------|---------------------------------------+
                             | signed HTTP, Step 3 of booking wizard only
+---------------------------v---------------------------------------+
|                          RAZORPAY                                  |
|  Checkout.js modal -> webhook confirms -> bookings.status updated  |
+---------------------------------------------------------------------+
```

Everything above the Supabase line is this document's scope. Everything at or below it is defined in `1-architecture-PRD.md` — don't redesign it here, just consume it.

**Web-specific request path:** every screen except the booking wizard's payment step talks straight to Supabase via `supabase-js` (no custom API layer). Only `Step3Payment.jsx` calls an Edge Function (`create-order`), and only Razorpay's webhook — never this client — flips a booking to CONFIRMED.

## Tech
React (Vite), `@supabase/supabase-js`, CSS or Tailwind, deployed on Vercel/Netlify as a static build.

## File structure
```
src/
  lib/supabaseClient.js
  auth/ (Login.jsx, Signup.jsx, useAuth.js)
  student/
    Home.jsx  Listings.jsx  PropertyDetail.jsx
    BookingWizard/ (Step1Details.jsx Step2Review.jsx Step3Payment.jsx)
    MyBookings.jsx
  owner/
    Dashboard.jsx  InventoryManager.jsx  MessMenuEditor.jsx
  admin/
    ResidentDirectory.jsx
  routes.jsx   -- role-based guards reading profiles.role
```

## Pages and required components

| Page | Must include |
|---|---|
| Home | search bar, location/budget/gender filters, featured listings grid |
| Listings | filter sidebar, property cards with availability badge |
| Property detail | photo gallery, amenities, mess menu tab, reviews list, "Book now" |
| Login/Signup | email/password or magic link form |
| Booking wizard step 1 | room summary, duration picker, resident info form |
| Booking wizard step 2 | price breakdown, 10-min lock countdown timer, terms checkbox |
| Booking wizard step 3 | Razorpay Checkout.js modal, success/receipt screen |
| My bookings | status badges (PENDING/CONFIRMED/FAILED/CANCELLED), receipt view |
| Owner dashboard | occupancy stats, recent bookings |
| Inventory manager | CRUD form for rooms, image upload to Storage |
| Mess menu editor | weekly menu form (breakfast/lunch/snacks/dinner per day) |

## Web-specific implementation notes

- Razorpay Web Checkout.js SDK, loaded via `<script>` tag, triggered from Step3Payment after calling the `create-order` Edge Function.
- Session persistence: `supabase-js` handles this via localStorage automatically — don't hand-roll token storage.
- Realtime: subscribe to `bookings` changes on `MyBookings.jsx` mount, unsubscribe on unmount.
- Route guards in `routes.jsx` redirect based on `profiles.role` fetched once after login and cached in context.

## Build order

1. Auth pages + session handling.
2. Home, Listings, Property detail — read-only, real data.
3. Owner CRUD (inventory + mess menu).
4. Booking wizard steps 1–2 (writes PENDING booking + lock).
5. Wire step 3 to `create-order` + Razorpay Checkout.js, test in Razorpay test mode.
6. Reviews (gated by CONFIRMED booking, enforced by RLS not UI).
7. Responsive/mobile-web pass, loading/error/empty states.

Do not build any payment logic beyond calling the two Edge Functions defined in the architecture doc — no client-side status writes, no client-computed amounts.
