import { createClient } from '@supabase/supabase-js';
import { cleanEnv, cleanUrl } from '@/lib/utils';

const SUPABASE_URL = cleanUrl(import.meta.env.VITE_SUPABASE_URL);
const SUPABASE_PUBLISHABLE_KEY = cleanEnv(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY);

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
