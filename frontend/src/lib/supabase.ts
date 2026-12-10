import { createClient } from '@supabase/supabase-js';
import Cookies from 'js-cookie';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase env vars. Check .env.local (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY).',
  );
}

 
const cookieStorage = {
  getItem: (key: string) => {
    return Cookies.get(key) ?? null;
  },
  setItem: (key: string, value: string) => {
   
    Cookies.set(key, value, { expires: 365, path: '/' });
  },
  removeItem: (key: string) => {
    Cookies.remove(key, { path: '/' });
  },
};

// 2. بنمرر الـ Storage الجديد لـ Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: cookieStorage, // ← هنا السر
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
<<<<<<< Updated upstream
});
=======
});
>>>>>>> Stashed changes
