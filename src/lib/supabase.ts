import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface AuditRequest {
  id?: string;
  name: string;
  email: string;
  company_name: string;
  company_size: string;
  primary_challenge: string;
  created_at?: string;
}
