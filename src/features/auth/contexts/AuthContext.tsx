import type { PropsWithChildren } from 'react'
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { getSupabaseClient } from '../../../lib/supabase/client'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: PropsWithChildren) {
    const [session, setSession] = useState<Session | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [configurationError, setConfigurationError] = useState<string | null>(null)

    useEffect(() => {
        let active = true

        try {
            const supabase = getSupabaseClient()

            supabase.auth.getSession().then(({ data, error }) => {
                if (!active) return
                if (error) {
                    setSession(null)
                } else {
                    setSession(data.session)
                }
                setIsLoading(false)
            })

            const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
                if (!active) return
                setSession(nextSession)
                setIsLoading(false)
            })

            return () => {
                active = false
                data.subscription.unsubscribe()
            }
        } catch (error) {
            queueMicrotask(() => {
                if (!active) return
                setConfigurationError(error instanceof Error ? error.message : 'Konfigurasi Supabase tidak valid.')
                setIsLoading(false)
            })
        }

        return () => {
            active = false
        }
    }, [])

    async function signIn(email: string, password: string) {
        const supabase = getSupabaseClient()
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
    }

    async function signOut() {
        const supabase = getSupabaseClient()
        const { error } = await supabase.auth.signOut()
        if (error) throw error
    }

    return (
        <AuthContext.Provider
            value={{
                user: session?.user ?? null,
                session,
                isLoading,
                configurationError,
                signIn,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
