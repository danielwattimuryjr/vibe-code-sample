create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  sku text not null check (length(trim(sku)) > 0),
  category text,
  stock integer not null default 0 check (stock >= 0),
  unit text not null check (length(trim(unit)) > 0),
  purchase_price numeric(15, 2) check (purchase_price is null or purchase_price >= 0),
  selling_price numeric(15, 2) check (selling_price is null or selling_price >= 0),
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists inventory_items_sku_unique
  on public.inventory_items (upper(trim(sku)));

create index if not exists inventory_items_name_idx
  on public.inventory_items (name);

create index if not exists inventory_items_category_idx
  on public.inventory_items (category);

create index if not exists inventory_items_updated_at_idx
  on public.inventory_items (updated_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists inventory_items_set_updated_at on public.inventory_items;
create trigger inventory_items_set_updated_at
before update on public.inventory_items
for each row
execute function public.set_updated_at();

alter table public.inventory_items enable row level security;

create policy "Authenticated users can read inventory"
  on public.inventory_items
  for select
  to authenticated
  using (auth.uid() is not null);

create policy "Authenticated users can create inventory"
  on public.inventory_items
  for insert
  to authenticated
  with check (auth.uid() is not null);

create policy "Authenticated users can update inventory"
  on public.inventory_items
  for update
  to authenticated
  using (auth.uid() is not null)
  with check (auth.uid() is not null);

create policy "Authenticated users can delete inventory"
  on public.inventory_items
  for delete
  to authenticated
  using (auth.uid() is not null);
