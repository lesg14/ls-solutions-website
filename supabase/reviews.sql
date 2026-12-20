-- Customer reviews. Run once in the Supabase SQL editor; it is safe to run again.
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 60),
  service text not null check (
    service in (
      'maintenance', 'operating-system', 'office', 'components',
      'upgrade', 'web', 'automation', 'advice'
    )
  ),
  rating smallint not null check (rating between 1 and 5),
  comment text not null check (char_length(btrim(comment)) between 10 and 500),
  -- Reviews are published automatically. Set to false to hide one.
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists reviews_created_at_idx on public.reviews (created_at desc);

alter table public.reviews enable row level security;

-- Visitors can only read visible reviews and add new ones: no edits or deletions,
-- and no control over the id, the date or the visibility.
revoke all on public.reviews from anon, authenticated;
grant select on public.reviews to anon, authenticated;
grant insert (name, service, rating, comment) on public.reviews to anon, authenticated;

drop policy if exists "Anyone can read visible reviews" on public.reviews;
create policy "Anyone can read visible reviews"
  on public.reviews for select to anon, authenticated
  using (is_visible);

drop policy if exists "Anyone can add reviews" on public.reviews;
create policy "Anyone can add reviews"
  on public.reviews for insert to anon, authenticated
  with check (is_visible);

-- Limits automated spam: at most 10 reviews per hour across the whole site.
create or replace function public.limit_reviews()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtext('public.reviews'));
  if (
    select count(*) from public.reviews
    where created_at > now() - interval '1 hour'
  ) >= 10 then
    raise exception 'Too many reviews, try again later';
  end if;
  return new;
end;
$$;

revoke all on function public.limit_reviews() from public, anon, authenticated;

drop trigger if exists limit_reviews on public.reviews;
create trigger limit_reviews
  before insert on public.reviews
  for each row execute function public.limit_reviews();
