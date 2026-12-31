alter table signups add column if not exists age_range text;
alter table signups add column if not exists founding_member boolean not null default false;
alter table signups add column if not exists conversation_choice text;
alter table signups add column if not exists conversation_other text;
alter table signups add column if not exists follow_up_token_hash text;
alter table signups add column if not exists follow_up_expires_at timestamptz;
