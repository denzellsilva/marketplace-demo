# Marketplace

A local marketplace built with Next.js, Tailwind CSS, shadcn-style UI components, and Supabase.

## Setup

1. Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from Supabase project API settings.
   - `SUPABASE_SERVICE_ROLE_KEY` as a server-only secret. Never prefix this key with `NEXT_PUBLIC_`.
   - `RESEND_API_KEY` and `RESEND_FROM_EMAIL` from Resend. The sender domain must be verified in Resend.
2. In the Supabase Dashboard SQL Editor, run `supabase/setup.sql` once. It creates the listings and messages tables, RLS/grants, and the public listing image bucket. The pgTAP access checks are in `supabase/tests/database/`.
3. Run the app:

   ```bash
   pnpm install
   pnpm dev
   ```

The listing feed, category/search filters, grid/list layout, detail route, and create-listing form use Supabase. Listing photos are validated and uploaded by the server to the `listing-images` bucket. Messages are stored server-side and emailed to the seller via Resend with the listing image and a link to its detail page.

## Seed listings

Start the app in development and open `http://localhost:3000/seed` or send a `POST` request to `/seed` to insert sample listings. The route is disabled when `NODE_ENV` is `production`. Seed records use stable IDs, so rerunning the request skips existing seed rows and does not modify or delete them.

## Data access notes

- Listing email addresses are readable by anyone because the public listing detail page displays seller contact information.
- This initial marketplace allows unauthenticated listing creation. Server routes validate writes and use the service-role key; browser clients can only read listings. It does not provide ownership, editing, or deletion of listings. Add Supabase Auth and ownership-based RLS before using it as a production marketplace.
- Message reads are not exposed to browser clients. Server APIs use the server-only service role key and validate writes. Add persistent rate limiting and anti-spam checks before exposing listing or message creation publicly.
- If Resend delivery fails after the database insert, the UI explains that the message was saved but the seller email could not be sent.
