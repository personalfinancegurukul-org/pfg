-- The plain count: one row for each visit to the website, with nothing that says who it was.
-- visitor_id and user_id stay empty: they are for later, and only after the person has said yes (see consents).
-- There is no IP column on purpose. The state is worked out from the IP by the hosting, and only the state is kept.
alter table pfg_tracking.visits
  alter column visit_id set default gen_random_uuid(),
  alter column visitor_id drop not null,
  add column page text check (page ~ '^/[^?#]*$' and char_length(page) <= 200), -- the first page they opened
  add column source text check (source ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(source) <= 80), -- utm_source in a link we shared
  add column medium text check (medium ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(medium) <= 80); -- utm_medium
