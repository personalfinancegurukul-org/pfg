-- Extra facts about a person, loaded once when their account is set up. No address reads or changes it.
-- Never put passwords, codes, money amounts or anything the code decides with in here. Those need a real column.

alter table auth.users
  add column additional_info jsonb not null default '{}'
    check (jsonb_typeof(additional_info) = 'object' and octet_length(additional_info::text) <= 10000);
