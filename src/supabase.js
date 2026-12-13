import { createClient } from '@supabase/supabase-js';

let supabase;

export function getSupabase() {
  if (supabase) return supabase;

  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  const missingKeys = [
    !url && 'VITE_SUPABASE_URL',
    !anonKey && 'VITE_SUPABASE_ANON_KEY'
  ].filter(Boolean);

  if (missingKeys.length > 0) {
    throw new Error(`Supabase is not configured. Add ${missingKeys.join(' and ')} to your .env.local file.`);
  }

  supabase = createClient(url, anonKey);
  return supabase;
}
