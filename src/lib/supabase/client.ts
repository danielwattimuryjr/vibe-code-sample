import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let sharedClient: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient {
    if (sharedClient) return sharedClient

    const url = import.meta.env.VITE_SUPABASE_URL
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!url || !anonKey) {
        throw new Error('Konfigurasi Supabase belum lengkap. Atur VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.')
    }

    sharedClient = createClient(url, anonKey, {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
        },
    })

    return sharedClient
}
