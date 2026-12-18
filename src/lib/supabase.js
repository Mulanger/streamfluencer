import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** Supabase client, or null when the env vars are not set (the site then uses bundled content). */
export const supabase = url && key ? createClient(url, key) : null;
