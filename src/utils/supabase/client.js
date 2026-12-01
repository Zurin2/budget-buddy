'use client';
import { createBrowserClient } from '@supabase/ssr';

// One client per browser tab. Creating a new client on every call spins up a
// fresh auth listener + token-refresh loop each time, which races on storage
// and surfaces as intermittent "Failed to fetch" on data pages.
let client;
export function getSupabase() {
  if (!client) {
    client = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    );
  }
  return client;
}
