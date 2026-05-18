import { createClient } from '@supabase/supabase-js'

// Get environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

console.log('Supabase URL:', supabaseUrl)
console.log('Supabase Anon Key:', supabaseAnonKey ? '***REDACTED***' : 'Not found')

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and anon key must be provided in environment variables. Please check your .env file.')
}

// Validate URL format
if (!supabaseUrl.match(/^https?:\/\/.+/)) {
  throw new Error(`Invalid Supabase URL format: ${supabaseUrl}. Must be a valid HTTP or HTTPS URL.`)
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)