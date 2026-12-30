alter table public.wage_statements
  add column if not exists employee_epf numeric(12,2) not null default 0 check (employee_epf >= 0),
  add column if not exists employer_epf numeric(12,2) not null default 0 check (employer_epf >= 0),
  add column if not exists other_deductions numeric(12,2) not null default 0 check (other_deductions >= 0),
  add column if not exists epf_applicable boolean not null default false;
