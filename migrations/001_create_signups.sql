create table if not exists signups (
  id text primary key,
  full_name text not null,
  email text not null unique,
  city text,
  interests jsonb not null,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists signups_created_at_idx on signups (created_at desc);

create table if not exists app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);
