-- The IP as it is, like the login's sessions. ip_encrypted and ip_hash are no longer used: a later file removes them, once no live code writes to them.
alter table platform_visitors.visits add column ip inet; -- personal data: empty it with deleteIps()

-- error: the lookup failed. unidentified: nobody knew the place.
alter table platform_visitors.visits drop constraint visits_place_source_check;
alter table platform_visitors.visits add constraint visits_place_source_check check (place_source in ('hosting', 'lookup', 'error', 'unidentified'));
