-- CEO governance and project close-out records for RADHEY.
alter table public.projects
  add column if not exists closed_at timestamptz,
  add column if not exists closing_statement text,
  add column if not exists closure_reference text;

create table if not exists public.company_policies (
 id uuid primary key default gen_random_uuid(),
 policy_code text not null unique,
 title text not null,
 category text not null,
 version text not null default '1.0',
 status text not null default 'draft' check (status in ('draft','under_review','approved','published','retired')),
 effective_from date,
 review_due date,
 policy_text text not null,
 review_notes text,
 created_by uuid references auth.users(id),
 approved_by uuid references auth.users(id),
 approved_at timestamptz,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.management_reviews (
 id uuid primary key default gen_random_uuid(),
 review_type text not null,
 subject text not null,
 review_date date not null default current_date,
 findings text not null,
 decision text,
 action_owner text,
 due_date date,
 status text not null default 'open' check (status in ('open','in_progress','completed','cancelled')),
 outcome text,
 created_by uuid references auth.users(id),
 closed_by uuid references auth.users(id),
 closed_at timestamptz,
 created_at timestamptz not null default now()
);
create table if not exists public.admin_action_log (
 id uuid primary key default gen_random_uuid(),
 action_type text not null,
 entity_type text not null,
 entity_id text,
 summary text not null,
 details jsonb not null default '{}'::jsonb,
 actor_id uuid references auth.users(id),
 created_at timestamptz not null default now()
);
create index if not exists company_policies_status_idx on public.company_policies(status,review_due);
create index if not exists management_reviews_status_idx on public.management_reviews(status,due_date);
create index if not exists admin_action_log_created_idx on public.admin_action_log(created_at desc);
do $$
declare t text;
begin
 foreach t in array array['company_policies','management_reviews','admin_action_log'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy %I on public.%I for all to authenticated using (exists (select 1 from public.user_roles ur where ur.user_id=(select auth.uid()) and ur.role::text in (''owner'',''admin''))) with check (exists (select 1 from public.user_roles ur where ur.user_id=(select auth.uid()) and ur.role::text in (''owner'',''admin'')))',t||'_ceo_access',t);
 end loop;
end $$;
