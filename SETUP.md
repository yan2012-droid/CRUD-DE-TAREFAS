# Setup Instructions

## 1. Get Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project or select an existing one
3. Go to **Settings** → **API**
4. Copy your **Project URL** and **anon public** key

## 2. Configure Environment Variables

1. Open the `.env` file in the root of your project
2. Replace the placeholder values with your actual Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 3. Create Database Table

In your Supabase dashboard, run this SQL in the SQL Editor:

```sql
-- Create tasks table
create table public.tasks (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  status text default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  completion_date timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS (Row Level Security)
alter table public.tasks enable row level security;

-- Create public access policy (for demo purposes)
create policy "Public access to tasks" on public.tasks
  for all using (true);

-- Add updated_at trigger
create function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger public_tasks_updated_at
  before update on public.tasks
  for each row
  execute procedure public.handle_updated_at();
```

## 4. Test the Connection

Start the development server and test the task management functionality.