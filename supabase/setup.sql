create table if not exists public.resources (
  id text primary key,
  owner_uid uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.resources enable row level security;

create table if not exists public.resource_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.resource_admins enable row level security;
revoke all on public.resource_admins from anon, authenticated;

grant select on public.resources to anon, authenticated;
grant insert, update, delete on public.resources to authenticated;

create or replace function public.is_resource_admin(check_user_id uuid)
returns boolean
language sql
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.resource_admins
    where user_id = check_user_id
  );
$$;

revoke all on function public.is_resource_admin(uuid) from public;
grant execute on function public.is_resource_admin(uuid) to authenticated;

drop policy if exists "Resources are readable by everyone" on public.resources;
create policy "Resources are readable by everyone"
  on public.resources for select
  using (true);

drop policy if exists "Signed-in users can create resources for themselves" on public.resources;
create policy "Signed-in users can create resources for themselves"
  on public.resources for insert to authenticated
  with check (owner_uid = (select auth.uid()));

create or replace function public.guard_resource_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.owner_uid = (select auth.uid())
    or (select public.is_resource_admin((select auth.uid()))) then
    return new;
  end if;

  if new.owner_uid is distinct from old.owner_uid
    or (new.data - array['downloads', 'rating', 'ratingCount', 'ratings', 'reported', 'reportReason', 'isTopRanked'])
      is distinct from
      (old.data - array['downloads', 'rating', 'ratingCount', 'ratings', 'reported', 'reportReason', 'isTopRanked']) then
    raise exception 'Only the resource owner or an administrator can edit resource details';
  end if;

  return new;
end;
$$;

revoke all on function public.guard_resource_update() from public;
grant execute on function public.guard_resource_update() to authenticated;

drop trigger if exists guard_resource_update on public.resources;
create trigger guard_resource_update
  before update on public.resources
  for each row execute function public.guard_resource_update();

drop policy if exists "Owners and admins can update resources" on public.resources;
create policy "Owners and admins can update resources"
  on public.resources for update to authenticated
  using (true)
  with check (true);

drop policy if exists "Owners and admins can delete resources" on public.resources;
create policy "Owners and admins can delete resources"
  on public.resources for delete to authenticated
  using (
    owner_uid = (select auth.uid())
    or (select public.is_resource_admin((select auth.uid())))
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'resources',
  'resources',
  true,
  26214400,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/zip',
    'application/x-zip-compressed',
    'image/png',
    'image/jpeg'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Resource files are publicly readable" on storage.objects;
create policy "Resource files are publicly readable"
  on storage.objects for select
  using (bucket_id = 'resources');

drop policy if exists "Signed-in users can upload resource files" on storage.objects;
create policy "Signed-in users can upload resource files"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'resources'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Owners and admins can delete resource files" on storage.objects;
create policy "Owners and admins can delete resource files"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'resources'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or (select public.is_resource_admin((select auth.uid())))
    )
  );

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'resources'
  ) then
    alter publication supabase_realtime add table public.resources;
  end if;
end
$$;
