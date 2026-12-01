begin;

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 3 and 100),
  description text not null check (
    char_length(btrim(description)) between 1 and 2000
  ),
  price numeric(12, 2) not null check (price > 0),
  category text not null check (
    category in (
      'Vehicles',
      'Property Rentals',
      'Apparel',
      'Classifieds',
      'Electronics',
      'Entertainment',
      'Family',
      'Free Stuff',
      'Garden & Outdoor',
      'Hobbies',
      'Home Goods',
      'Home Improvement',
      'Home Sales',
      'Musical Instruments',
      'Office Supplies',
      'Pet Supplies',
      'Sporting Goods',
      'Toys & Games',
      'Buy and sell groups'
    )
  ),
  location text not null,
  seller_email text not null check (char_length(seller_email) between 3 and 254),
  image_url text not null,
  created_at timestamptz not null default now()
);

create index listings_created_at_idx
  on public.listings (created_at desc);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  buyer_email text not null check (char_length(buyer_email) between 3 and 254),
  body text not null check (char_length(btrim(body)) between 1 and 5000),
  created_at timestamptz not null default now()
);

create index messages_listing_id_created_at_idx
  on public.messages (listing_id, created_at desc);

alter table public.listings enable row level security;
alter table public.messages enable row level security;

revoke all on table public.listings from public, anon, authenticated;
revoke all on table public.messages from public, anon, authenticated;

grant usage on schema public to anon, authenticated, service_role;
grant select on table public.listings to anon, authenticated;
grant all on table public.listings to service_role;
grant all on table public.messages to service_role;

create policy "Public can read listings"
  on public.listings
  for select
  to anon, authenticated
  using (true);

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'listing-images',
  'listing-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
);

commit;
