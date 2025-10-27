// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

// Use the correct environment variable names
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL 
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY 

// Validate Supabase configuration
if (!supabaseUrl || supabaseUrl === 'undefined') {
  console.error('❌ Supabase URL is not configured. Please set VITE_SUPABASE_URL in your .env file');
  throw new Error('Supabase URL is required');
}

if (!supabaseAnonKey || supabaseAnonKey === 'undefined') {
  console.error('❌ Supabase Anon Key is not configured. Please set VITE_SUPABASE_ANON_KEY in your .env file');
  throw new Error('Supabase Anon Key is required');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

