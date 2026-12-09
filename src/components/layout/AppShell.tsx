import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../../features/auth/contexts/useAuth'

export function AppShell() {
    const { signOut, user } = useAuth()
    const [isSigningOut, setIsSigningOut] = useState(false)

    async function handleSignOut() {
        setIsSigningOut(true)
        try {
            await signOut()
        } finally {
            setIsSigningOut(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-950">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                    <span className="text-lg font-semibold">Inventaris Bersama</span>
                    <div className="flex items-center gap-3">
                        {user?.email && <span className="hidden text-sm text-slate-600 sm:inline">{user.email}</span>}
                        <button
                            type="button"
                            onClick={handleSignOut}
                            disabled={isSigningOut}
                            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 disabled:opacity-50"
                        >
                            {isSigningOut ? 'Keluar...' : 'Keluar'}
                        </button>
                    </div>
                </div>
            </header>
            <Outlet />
        </div>
    )
}
