-- MrCurtain Material Library — Supabase PostgreSQL schema

create extension if not exists "uuid-ossp";

create table if not exists suppliers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  contact_name text,
  phone text,
  email text,
  note text,
  created_at timestamptz default now()
);

create table if not exists fabrics (
  id uuid primary key default uuid_generate_v4(),

  fabric_code text unique not null,
  supplier_code text,
  supplier_id uuid references suppliers(id) on delete set null,

  brand text,
  collection text,
  pattern_name text,
  color_code text,
  color_name text,
  color_family text,
  tone text,
  surface text,

  main_use text,
  secondary_uses text[] default '{}',
  design_styles text[] default '{}',
  spatial_feels text[] default '{}',
  suitable_spaces text[] default '{}',
  highlight_level text,

  composition text,
  width_cm numeric,
  weight_gsm numeric,
  martindale integer,
  wyzenbeek integer,
  light_fastness text,
  features text[] default '{}',
  standards text[] default '{}',
  care_instruction text,

  price_tier text check (price_tier in ('Basic', 'Basic+', 'Premium', 'Signature')),
  sample_status text default 'unknown',
  stock_status text default 'unknown',

  designer_note text,
  sale_note text,
  production_note text,

  is_public boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists fabric_assets (
  id uuid primary key default uuid_generate_v4(),
  fabric_id uuid not null references fabrics(id) on delete cascade,
  asset_type text not null check (asset_type in ('texture', 'application', 'moodboard', 'certificate', 'render')),
  url text not null,
  alt_text text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists moodboards (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid,
  project_name text not null,
  client_name text,
  style_direction text,
  space_type text,
  note text,
  status text default 'draft',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists moodboard_items (
  id uuid primary key default uuid_generate_v4(),
  moodboard_id uuid not null references moodboards(id) on delete cascade,
  fabric_id uuid not null references fabrics(id) on delete cascade,
  application text,
  note text,
  sort_order integer default 0,
  created_at timestamptz default now()
);

create table if not exists consultation_requests (
  id uuid primary key default uuid_generate_v4(),
  moodboard_id uuid references moodboards(id) on delete set null,
  name text not null,
  company text,
  phone text,
  email text,
  project_note text,
  status text default 'new',
  created_at timestamptz default now()
);

create index if not exists idx_fabrics_public on fabrics(is_public);
create index if not exists idx_fabrics_main_use on fabrics(main_use);
create index if not exists idx_fabrics_color_family on fabrics(color_family);
create index if not exists idx_fabrics_price_tier on fabrics(price_tier);
create index if not exists idx_fabrics_design_styles on fabrics using gin(design_styles);
create index if not exists idx_fabrics_spatial_feels on fabrics using gin(spatial_feels);
create index if not exists idx_fabrics_features on fabrics using gin(features);
