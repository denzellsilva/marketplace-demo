begin;

select plan(13);

select has_table('public', 'listings', 'Listings table exists');
select has_table('public', 'messages', 'Messages table exists');
select ok(
  (select relrowsecurity from pg_class where oid = 'public.listings'::regclass),
  'Listings has row-level security enabled'
);
select ok(
  (select relrowsecurity from pg_class where oid = 'public.messages'::regclass),
  'Messages has row-level security enabled'
);
select ok(
  has_table_privilege('anon', 'public.listings', 'SELECT'),
  'Anonymous users can read listings'
);
select ok(
  has_table_privilege('authenticated', 'public.listings', 'SELECT'),
  'Authenticated users can read listings'
);
select ok(
  not has_table_privilege('anon', 'public.listings', 'INSERT'),
  'Anonymous users cannot write listings directly'
);
select ok(
  not has_table_privilege('authenticated', 'public.listings', 'INSERT'),
  'Authenticated users cannot write listings directly'
);
select ok(
  not has_table_privilege('anon', 'public.messages', 'SELECT'),
  'Anonymous users cannot read messages'
);
select ok(
  not has_table_privilege('anon', 'public.messages', 'INSERT'),
  'Anonymous users cannot write messages'
);
select ok(
  has_table_privilege('service_role', 'public.messages', 'SELECT'),
  'The server role can read messages'
);
select ok(
  has_table_privilege('service_role', 'public.messages', 'INSERT'),
  'The server role can write messages'
);
select ok(
  (select count(*) = 1 from storage.buckets where id = 'listing-images' and public),
  'Listing images use a public bucket'
);

select * from finish();

rollback;
