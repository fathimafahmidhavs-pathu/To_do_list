# Todo App

A full-stack todo application built with Next.js 16 and Supabase.

## Setup

1. Create a project at https://supabase.com

2. Fill in your credentials in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. In the Supabase SQL Editor, run:
   ```sql
   create table todos (
     id uuid primary key default gen_random_uuid(),
     user_id uuid references auth.users(id) on delete cascade not null,
     title text not null,
     is_complete boolean not null default false,
     created_at timestamptz not null default now()
   );
   alter table todos enable row level security;
   create policy "Users manage own todos" on todos
     using (auth.uid() = user_id)
     with check (auth.uid() = user_id);
   ```

4. In Supabase **Authentication > Providers**, ensure **Email** is enabled.

5. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run integration tests (Playwright) |

## E2E tests with real credentials

Set these env vars to run the credential-dependent Playwright tests:

```bash
SUPABASE_E2E_EMAIL=test@example.com SUPABASE_E2E_PASSWORD=yourpassword npm run test:e2e
```
