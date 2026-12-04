import type { SupabaseClient } from '@supabase/supabase-js';

let client: Promise<SupabaseClient> | null = null;

/**
 * The Supabase client, loaded on first use: the forms only need it when they are sent, so its ~34 KB (gzip)
 * stays off the page load, and a build without the env variables still renders every page.
 */
export function getSupabase(): Promise<SupabaseClient> {
  client ??= import('@supabase/supabase-js')
    .then(({ createClient }) => createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY))
    .catch((err) => {
      client = null; // a failed load (a network blip, a chunk gone after a redeploy) is retried on the next send
      throw err;
    });
  return client;
}

/** Insert one row; a network failure resolves to an error instead of leaving the form stuck on "sending". */
export async function insertRow(table: string, row: Record<string, unknown>): Promise<{ error: unknown }> {
  try {
    const supabase = await getSupabase();
    const { error } = await supabase.from(table).insert(row);
    return { error };
  } catch (error) {
    return { error };
  }
}
