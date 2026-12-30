alter table public.wage_statements
  add column if not exists pf_wage_basis numeric(12,2) not null default 0 check (pf_wage_basis >= 0);
