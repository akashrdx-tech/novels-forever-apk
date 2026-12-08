import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

// Public (anon) client built per call: the counter is readable by anyone and only
// changes through the increment_install_count database function.
function publicClient() {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Backend is not configured");
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
          h.delete("Authorization");
        }
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export async function readInstallCount(): Promise<number> {
  const { data, error } = await publicClient()
    .from("app_stats")
    .select("install_count")
    .eq("id", 1)
    .maybeSingle();
  if (error) throw new Error(error.message);
  return Number(data?.install_count ?? 0);
}

export async function addInstall(): Promise<number> {
  const { data, error } = await publicClient().rpc("increment_install_count");
  if (error) throw new Error(error.message);
  return Number(data ?? 0);
}
