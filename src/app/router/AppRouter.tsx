import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../../components/layout/AppShell'
import { LoginPage } from '../../features/auth/components/LoginPage'
import { ProtectedRoute } from '../../features/auth/components/ProtectedRoute'

export function AppRouter() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
                element={
                    <ProtectedRoute>
                        <AppShell />
                    </ProtectedRoute>
                }
            >
                <Route
                    index
                    element={
                        <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center justify-center px-6 py-12">
                            <section className="w-full rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
                                <p className="mb-2 text-sm font-medium text-blue-700">Dasbor</p>
                                <h1 className="text-3xl font-bold text-slate-950">Manajemen Inventaris</h1>
                                <p className="mt-3 max-w-xl text-slate-600">Inventaris bersama siap digunakan setelah data Supabase dikonfigurasi.</p>
                            </section>
                        </main>
                    }
                />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
