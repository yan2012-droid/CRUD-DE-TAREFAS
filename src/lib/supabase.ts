import { createClient } from '@supabase/supabase-js'

// Obter variáveis de ambiente
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('Supabase URL:', supabaseUrl)
console.log('Supabase Anon Key:', supabaseAnonKey ? '***REDACTED***' : 'Não encontrado')

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('A URL e a chave anon do Supabase devem ser fornecidas nas variáveis de ambiente. Verifique seu arquivo .env.')
}

// Validar formato da URL
if (!supabaseUrl.match(/^https?:\/\/.+/)) {
  throw new Error(`Formato de URL do Supabase inválido: ${supabaseUrl}. Deve ser uma URL HTTP ou HTTPS válida.`)
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)