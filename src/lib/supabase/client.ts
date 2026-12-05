import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ziopeltcopzvyyxsmvap.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_Cj3ZCMUcRPUkCIYDitH1eg_lnlTXMA-";
const schema = process.env.NEXT_PUBLIC_SUPABASE_SCHEMA || "public";

export function createClient() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return createBrowserClient<any, any>(supabaseUrl, supabaseAnonKey, {
    db: { schema },
  });
}
