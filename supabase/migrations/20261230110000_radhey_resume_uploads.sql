alter table public.worker_applications add column if not exists resume_path text;

create policy "public upload applicant resumes"
on storage.objects for insert to anon, authenticated
with check (
  bucket_id = 'radhey-private-files'
  and (storage.foldername(name))[1] = 'applications'
);
