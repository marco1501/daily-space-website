-- Datenmodell Mini-CRM. In Supabase im SQL Editor einmal ausführen.

create type contact_status as enum ('neu', 'kontaktiert', 'termin', 'kunde');

create table contacts (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique check (email = lower(email) and char_length(email) <= 254),
  name        text,
  status      contact_status not null default 'neu',
  source      text not null default 'website' check (char_length(source) <= 50),
  consent_at  timestamptz not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table notes (
  id          uuid primary key default gen_random_uuid(),
  contact_id  uuid not null references contacts(id) on delete cascade,
  body        text not null check (char_length(body) between 1 and 5000),
  created_at  timestamptz not null default now()
);

create index notes_contact_id_idx on notes (contact_id, created_at desc);
create index contacts_status_idx on contacts (status, created_at desc);

create function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger contacts_set_updated_at
  before update on contacts
  for each row execute function set_updated_at();

-- Row Level Security: an, ohne öffentliche Regeln.
-- Zugriff läuft nur über den Server mit dem service_role key (umgeht RLS).
alter table contacts enable row level security;
alter table notes enable row level security;
