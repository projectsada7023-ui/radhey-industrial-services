-- Advanced RADHEY admin modules: private staff data, renewal alerts, inspections and records.
create table if not exists public.worker_performance_reviews (
 id uuid primary key default gen_random_uuid(), worker_id uuid not null references public.workers(id) on delete cascade,
 score numeric(2,1) not null check (score between 1 and 5), review_date date not null default current_date,
 notes text, reviewer_id uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.contract_records (
 id uuid primary key default gen_random_uuid(), contract_number text not null unique,
 client_id uuid references public.clients(id) on delete set null, project_id uuid references public.projects(id) on delete set null,
 start_date date not null, end_date date not null, renewal_notice_days integer not null default 45 check (renewal_notice_days between 1 and 365),
 status text not null default 'active' check (status in ('active','renewed','expired','closed')), notes text,
 created_by uuid references auth.users(id), created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 check (end_date >= start_date)
);
create table if not exists public.client_followups (
 id uuid primary key default gen_random_uuid(), lead_id uuid references public.leads(id) on delete cascade,
 client_id uuid references public.clients(id) on delete cascade, due_at timestamptz not null, outcome text not null,
 status text not null default 'scheduled' check (status in ('scheduled','completed','cancelled')), notes text,
 assigned_to uuid references auth.users(id), created_at timestamptz not null default now(),
 check (lead_id is not null or client_id is not null)
);
create table if not exists public.site_inspections (
 id uuid primary key default gen_random_uuid(), project_id uuid not null references public.projects(id) on delete cascade,
 inspector_id uuid references auth.users(id), inspection_date date not null default current_date, area text not null,
 checklist jsonb not null default '{}'::jsonb, safety_score integer not null default 100 check (safety_score between 0 and 100),
 findings text, corrective_action text, photo_paths text[] not null default '{}',
 status text not null default 'clear' check (status in ('clear','action_required','open','closed')), created_at timestamptz not null default now()
);
create table if not exists public.manpower_replacement_requests (
 id uuid primary key default gen_random_uuid(), project_id uuid not null references public.projects(id) on delete cascade,
 absent_worker_id uuid references public.workers(id) on delete set null, replacement_worker_id uuid references public.workers(id) on delete set null,
 required_trade text not null, shift_name text, needed_by timestamptz not null, reason text not null,
 status text not null default 'open' check (status in ('open','assigned','fulfilled','cancelled')),
 notes text, requested_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create table if not exists public.company_documents (
 id uuid primary key default gen_random_uuid(), title text not null, category text not null, document_date date,
 expires_on date, tags text[] not null default '{}', file_path text not null unique, file_name text not null,
 mime_type text, notes text, uploaded_by uuid references auth.users(id), created_at timestamptz not null default now()
);
create index if not exists worker_performance_reviews_worker_date_idx on public.worker_performance_reviews(worker_id,review_date desc);
create index if not exists contract_records_end_date_idx on public.contract_records(status,end_date);
create index if not exists client_followups_due_idx on public.client_followups(status,due_at);
create index if not exists site_inspections_date_idx on public.site_inspections(inspection_date desc);
create index if not exists replacement_requests_status_idx on public.manpower_replacement_requests(status,needed_by);
create index if not exists company_documents_expiry_idx on public.company_documents(expires_on);
create index if not exists company_documents_tags_idx on public.company_documents using gin(tags);
do $$
declare t text;
begin
 foreach t in array array['worker_performance_reviews','contract_records','client_followups','site_inspections','manpower_replacement_requests','company_documents'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy %I on public.%I for all to authenticated using (exists (select 1 from public.user_roles ur where ur.user_id = (select auth.uid()) and ur.role::text in (''owner'',''admin'',''operations'',''hr'',''site_supervisor'',''accounts''))) with check (exists (select 1 from public.user_roles ur where ur.user_id = (select auth.uid()) and ur.role::text in (''owner'',''admin'',''operations'',''hr'',''site_supervisor'',''accounts'')))',t||'_staff_access',t);
 end loop;
end $$;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('radhey-company-documents','radhey-company-documents',false,20971520,array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=false,file_size_limit=20971520,allowed_mime_types=excluded.allowed_mime_types;
create policy "radhey staff read private company documents" on storage.objects for select to authenticated using (bucket_id='radhey-company-documents' and exists (select 1 from public.user_roles ur where ur.user_id=(select auth.uid()) and ur.role::text in ('owner','admin','operations','hr','site_supervisor','accounts')));
create policy "radhey staff upload private company documents" on storage.objects for insert to authenticated with check (bucket_id='radhey-company-documents' and exists (select 1 from public.user_roles ur where ur.user_id=(select auth.uid()) and ur.role::text in ('owner','admin','operations','hr','site_supervisor','accounts')));
create policy "radhey staff delete private company documents" on storage.objects for delete to authenticated using (bucket_id='radhey-company-documents' and exists (select 1 from public.user_roles ur where ur.user_id=(select auth.uid()) and ur.role::text in ('owner','admin','operations','hr','site_supervisor','accounts')));
