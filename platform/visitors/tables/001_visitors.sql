-- Platform: visitors. Which browser came, what it did, and what the person agreed to.
-- Only this platform may read or change these tables.
-- user_id comes from the application's login, with no database link, so this platform stands alone.
-- That means deleting an account must also call forgetUser(): the database won't do it by itself.
-- Never save money amounts, typed words, passwords, tokens or exact coordinates here.

create schema platform_visitors;

-- One browser of someone who said yes. Not a person: a family can share one browser.
create table platform_visitors.visitors (
  visitor_id    uuid primary key default gen_random_uuid(),
  product       text not null check (char_length(product) <= 40),
  token_hash    text not null unique, -- SHA-256 of the cookie. The cookie itself is never saved
  first_touch   jsonb check (octet_length(first_touch::text) <= 4000), -- how they first came. Never overwritten
  first_seen_at timestamptz not null default now(),
  last_seen_at  timestamptz not null default now()
);

-- One device and browser setup, shared by many visits to save space. Never use it to recognise a person.
create table platform_visitors.device_profiles (
  device_profile_id uuid primary key default gen_random_uuid(),
  profile_hash  text not null unique,
  device_type   text check (device_type in ('phone', 'tablet', 'computer')),
  os            text check (char_length(os) <= 40),
  browser       text check (char_length(browser) <= 40),
  info          jsonb not null default '{}' check (octet_length(info::text) <= 4000),
  created_at    timestamptz not null default now()
);

-- One visit. It is over 30 minutes after last_activity_at.
create table platform_visitors.visits (
  visit_id      uuid primary key default gen_random_uuid(),
  product       text not null check (char_length(product) <= 40),
  visitor_id    uuid not null references platform_visitors.visitors (visitor_id) on delete cascade,
  device_profile_id uuid references platform_visitors.device_profiles (device_profile_id),
  user_id       text check (char_length(user_id) <= 100), -- empty until they log in. One visit never has two users
  started_at    timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  entry_path    text check (entry_path ~ '^/[^?#]*$' and char_length(entry_path) <= 200), -- never the part after ? or #
  referrer_domain text check (referrer_domain !~ '[/?#]' and char_length(referrer_domain) <= 100),
  utm_source    text check (char_length(utm_source) <= 100),
  utm_medium    text check (char_length(utm_medium) <= 100),
  utm_campaign  text check (char_length(utm_campaign) <= 100),
  country       text check (char_length(country) <= 60), -- a rough guess from the IP
  region        text check (char_length(region) <= 60),
  city          text check (char_length(city) <= 60),
  place_source  text check (place_source in ('hosting', 'lookup')),
  ip_encrypted  text check (char_length(ip_encrypted) <= 200), -- at most one of these two is filled: the setting saveIp decides
  ip_hash       text check (char_length(ip_hash) = 64),
  info          jsonb not null default '{}' check (octet_length(info::text) <= 4000),
  check (ip_encrypted is null or ip_hash is null)
);
create index visits_by_visitor on platform_visitors.visits (visitor_id, last_activity_at desc);
create index visits_by_time on platform_visitors.visits (product, started_at);
create index visits_by_user on platform_visitors.visits (user_id) where user_id is not null;
create index visits_by_profile on platform_visitors.visits (device_profile_id);

-- One row for each thing that happened.
create table platform_visitors.events (
  event_id      uuid primary key default gen_random_uuid(), -- made by the browser, so a retry has the same one
  product       text not null check (char_length(product) <= 40),
  visit_id      uuid references platform_visitors.visits (visit_id) on delete cascade, -- empty when the backend reports something and there is no visit
  page_id       uuid,
  name          text not null check (name ~ '^[a-z]+(_[a-z0-9]+)*$' and char_length(name) <= 40),
  source        text not null check (source in ('frontend', 'backend')),
  occurred_at   timestamptz not null default now(),
  received_at   timestamptz not null default now(),
  path          text check (path ~ '^/[^?#]*$' and char_length(path) <= 200),
  dedupe_key    text not null check (char_length(dedupe_key) = 64), -- scrambled, because it can be made from a user_id
  properties    jsonb not null default '{}' check (octet_length(properties::text) <= 2000),
  unique (product, dedupe_key)
);
create index events_by_visit on platform_visitors.events (visit_id, occurred_at);
create index events_by_name on platform_visitors.events (product, name, occurred_at);

-- One row each time someone says yes or no. Old rows are the record.
create table platform_visitors.consent_records (
  consent_id     bigint generated always as identity primary key,
  product        text not null check (char_length(product) <= 40),
  visitor_id     uuid references platform_visitors.visitors (visitor_id) on delete set null, -- empty when they said no
  status         text not null check (status in ('granted', 'declined', 'withdrawn')),
  policy_version text not null check (char_length(policy_version) <= 20),
  privacy_signal boolean not null default false, -- the browser asked not to be tracked (Sec-GPC)
  recorded_at    timestamptz not null default now()
);
create index consent_by_visitor on platform_visitors.consent_records (visitor_id);

-- Settings that can change without a release. No row means the normal settings.
create table platform_visitors.tracking_config (
  product    text primary key check (char_length(product) <= 40),
  version    integer not null default 1,
  settings   jsonb not null default '{}' check (octet_length(settings::text) <= 4000),
  updated_at timestamptz not null default now()
);

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table platform_visitors.visitors        enable row level security;
alter table platform_visitors.device_profiles enable row level security;
alter table platform_visitors.visits          enable row level security;
alter table platform_visitors.events          enable row level security;
alter table platform_visitors.consent_records enable row level security;
alter table platform_visitors.tracking_config enable row level security;
