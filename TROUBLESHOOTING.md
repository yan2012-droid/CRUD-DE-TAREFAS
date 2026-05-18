# Guia de Solução de Problemas

## Erro: "Failed to fetch" ao criar tarefas

**Causa:** As credenciais do Supabase no arquivo .env ainda são placeholders.

**Solução:**

### 1. Obter Credenciais Reais do Supabase

1. Acesse [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá para **Settings** → **API**
4. Copie os valores:
   - **Project URL**: (deve começar com `https://`)
   - **anon public key**: (começa com `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### 2. Atualizar Arquivo .env

Abra o arquivo `.env` e substitua:

```env
# Trocar de placeholder para valores reais
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Verificar Formato dos Valores

- **URL**: Deve começar com `https://` (não `http://`)
- **Chave**: Deve ser uma string JWT válida (começa com `eyJ...`)

### 4. Reiniciar Aplicação

Após atualizar o .env, reinicie o servidor de desenvolvimento:

```bash
# Se estiver usando npm
npm run dev

# Se estiver usando yarn
yarn dev
```

### 5. Verificar Conexão

Acesse `/tasks` e tente criar uma tarefa. Se aparecer mensagens de sucesso, a conexão está funcionando!

## Se o erro persistir:

1. Verifique se o CORS está configurado no Supabase
2. Verifique se a tabela "tasks" existe no seu banco de dados
3. Verifique se as variáveis de ambiente estão carregando corretamente (veja o console do navegador)