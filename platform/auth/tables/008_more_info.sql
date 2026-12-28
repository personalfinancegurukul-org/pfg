-- Room for extra facts about a device or a login that have no column yet. No address reads or changes them.
-- Never put passwords, codes, tokens, coordinates or money amounts in here. A fact the code uses gets a real column.

alter table auth.user_devices
  add column additional_info jsonb not null default '{}'
    check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000);

alter table auth.sessions
  add column additional_info jsonb not null default '{}'
    check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000);
