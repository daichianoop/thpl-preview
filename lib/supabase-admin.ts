import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// This client uses the Service Role key, bypassing RLS.
// NEVER use this client on the frontend, ONLY in server components or API routes.
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);