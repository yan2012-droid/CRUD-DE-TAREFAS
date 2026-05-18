# Instruções de Configuração

## 1. Obter Credenciais do Supabase

1. Acesse o [Dashboard do Supabase](https://app.supabase.com)
2. Crie um novo projeto ou selecione um existente
3. Vá para **Configurações** → **API**
4. Copie sua **URL do Projeto** e **chave anon pública**

## 2. Configurar Variáveis de Ambiente

1. Abra o arquivo `.env` na raiz do seu projeto
2. Substitua os valores de placeholder por suas credenciais reais do Supabase:
   ```
   VITE_SUPABASE_URL=https://seu-id-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## 3. Criar Tabela do Banco de Dados

No dashboard do Supabase, execute este SQL no Editor SQL:

```sql
-- Criar tabela de tarefas
create table public.tasks (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  status text default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  completion_date timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Habilitar RLS (Row Level Security)
alter table public.tasks enable row level security;

-- Criar política de acesso público (para fins de demonstração)
create policy "Acesso público às tarefas" on public.tasks
  for all using (true);

-- Adicionar trigger de updated_at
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

## 4. Testar a Conexão

Inicie o servidor de desenvolvimento e teste a funcionalidade de gerenciamento de tarefas.