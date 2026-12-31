-- Module: contact. Only counts messages, so nobody can flood our mailbox and stop the sign-up codes, which leave from the same one.
-- Only this module may read or change this table.
-- There is no column for the email address or the words on purpose: they go to our mailbox and are never saved here.

create schema pfg_contact;

create table pfg_contact.sent (
  sent_at timestamptz not null default now()
);
create index sent_by_time on pfg_contact.sent (sent_at);

-- A second lock: anyone who isn't the owner of the table sees no rows, even if a host opens the database to the internet.
alter table pfg_contact.sent enable row level security;
