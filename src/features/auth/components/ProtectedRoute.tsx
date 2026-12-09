import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

export function ProtectedRoute({ children }: PropsWithChildren) {
    const { user, isLoading } = useAuth()
    const location = useLocation()

    if (isLoading) {
        return <main className="flex min-h-screen items-center justify-center bg-slate-50">Memuat sesi...</main>
    }

    if (!user) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }

    return children
}
