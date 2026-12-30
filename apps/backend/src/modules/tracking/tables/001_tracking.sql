-- Module: tracking. Where people go on the website and app, and where they leave.
-- Only this module may read or change these tables.
-- Save nothing except the consent answer until the privacy page is updated and the person has said yes.
-- There is no free-text or "details" column on purpose: money amounts and typed words must never come here.
-- user_id is platform/auth's user_id, with no database link, so this module stands alone.
-- That means deleting an account must also call this module: the database won't do it by itself.

create schema pfg_tracking;

-- One row each time someone says yes or no. The newest row counts; old rows are the record.
create table pfg_tracking.consents (
  consent_id      bigint generated always as identity primary key,
  visitor_id      uuid not null, -- a random number for one browser
  user_id         uuid, -- empty when not logged in
  privacy_version date not null,
  agreed          boolean not null,
  decided_at      timestamptz not null default now()
);
create index consents_newest on pfg_tracking.consents (visitor_id, decided_at desc, consent_id desc);
create index consents_by_user on pfg_tracking.consents (user_id) where user_id is not null;

-- The plain count: one row for each visit to the website, with nothing that says who it was.
-- visitor_id and user_id stay empty: they are for later, and only after the person has said yes (see consents).
-- There is no IP column on purpose. The state is worked out from the IP by the hosting, and only the state is kept.
create table pfg_tracking.visits (
  visit_id     uuid primary key default gen_random_uuid(),
  visitor_id   uuid,
  user_id      uuid,
  device_type  text check (device_type in ('phone', 'tablet', 'computer')),
  os           text check (char_length(os) <= 40),
  browser      text check (char_length(browser) <= 40),
  country      text check (char_length(country) <= 60),
  region       text check (char_length(region) <= 60),
  page         text check (page ~ '^/[^?#]*$' and char_length(page) <= 200), -- the first page they opened
  came_from    text check (came_from !~ '[/?#]' and char_length(came_from) <= 100), -- only the site's name: youtube.com
  source       text check (source ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(source) <= 80), -- utm_source in a link we shared
  medium       text check (medium ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(medium) <= 80), -- utm_medium
  campaign     text check (campaign ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(campaign) <= 80),
  started_at   timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create index visits_by_time on pfg_tracking.visits (started_at);
create index visits_by_visitor on pfg_tracking.visits (visitor_id, started_at desc);
create index visits_by_user on pfg_tracking.visits (user_id) where user_id is not null;

-- One row per page opened. The pulse, about every 15 seconds while the page is on screen, updates this row.
create table pfg_tracking.page_views (
  page_view_id   uuid primary key, -- made by the browser
  visit_id       uuid not null references pfg_tracking.visits (visit_id) on delete cascade,
  path           text not null check (path ~ '^/[^?#]*$' and char_length(path) <= 200), -- never the part after ? or #
  opened_at      timestamptz not null default now(),
  last_seen_at   timestamptz not null default now(),
  active_seconds integer not null default 0 check (active_seconds >= 0),
  scroll_percent smallint not null default 0 check (scroll_percent between 0 and 100)
);
create index page_views_by_visit on pfg_tracking.page_views (visit_id, opened_at);
create index page_views_by_path on pfg_tracking.page_views (path, opened_at);

-- Something they did, such as quiz-started or finance-check-part-3.
create table pfg_tracking.events (
  event_id     uuid primary key, -- made by the browser
  visit_id     uuid not null references pfg_tracking.visits (visit_id) on delete cascade,
  page_view_id uuid references pfg_tracking.page_views (page_view_id) on delete cascade,
  action       text not null check (action ~ '^[a-z]+(-[a-z0-9]+)*$' and char_length(action) <= 40), -- the list is in packages/contracts
  item_id      text check (item_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(item_id) <= 80), -- a lesson or quiz ID
  happened_at  timestamptz not null default now()
);
create index events_by_visit on pfg_tracking.events (visit_id, happened_at);
create index events_by_page_view on pfg_tracking.events (page_view_id) where page_view_id is not null;
create index events_by_action on pfg_tracking.events (action, happened_at);

-- A second lock: anyone who isn't the owner of the tables sees no rows, even if a host opens the database to the internet.
alter table pfg_tracking.consents   enable row level security;
alter table pfg_tracking.visits     enable row level security;
alter table pfg_tracking.page_views enable row level security;
alter table pfg_tracking.events     enable row level security;
