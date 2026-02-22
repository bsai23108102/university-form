# Khayal Ki University Form

Yeh project ab sirf application form ke liye configured hai.

## Supabase mein kya dalna hai

Supabase dashboard se yeh 2 values copy karo:

- `NEXT_PUBLIC_SUPABASE_URL` → `Project Settings > API > Project URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → `Project Settings > API > anon public key`

Phir root mein `.env.local` banao:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## Supabase table create karni hai

Supabase SQL Editor mein yeh query run karo:

```sql
create table if not exists applications (
  id bigint generated always as identity primary key,
  application_id text unique not null,
  full_name text not null,
  email text not null,
  phone text not null,
  cnic text not null,
  program text not null,
  previous_institution text not null,
  gpa numeric not null,
  transcript_name text,
  cnic_copy_name text,
  status text not null default 'Pending',
  created_at timestamp with time zone not null default now()
);
```

## Run

```bash
npm install
npm run dev
```
