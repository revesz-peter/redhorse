-- Early-access requests from the full form (name, email, company, team size).
create table if not exists access_requests (
  id          bigint generated always as identity primary key,
  name        text        not null,
  email       text        not null,
  company     text        not null,
  team_size   text        not null,
  created_at  timestamptz not null default now()
);

create index if not exists access_requests_created_at_idx on access_requests (created_at desc);

-- "Notify me when it drops" list from the hero. One row per address.
create table if not exists launch_list (
  email       text        primary key,
  created_at  timestamptz not null default now()
);
