import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation } from 'react-router-dom'
import { loginSchema, type LoginValues } from '../schemas/loginSchema'
import { useAuth } from '../contexts/useAuth'

export function LoginPage() {
    const { user, isLoading, signIn, configurationError } = useAuth()
    const location = useLocation()
    const [serverError, setServerError] = useState<string | null>(null)
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) })

    if (isLoading) {
        return <main className="flex min-h-screen items-center justify-center bg-slate-50">Memuat sesi...</main>
    }

    const from = (location.state as { from?: string } | null)?.from ?? '/'

    if (user) {
        return <Navigate to={from} replace />
    }

    async function onSubmit(values: LoginValues) {
        setServerError(null)
        try {
            await signIn(values.email, values.password)
        } catch (error) {
            const message = error instanceof Error ? error.message : ''
            if (message.includes('Invalid login credentials')) {
                setServerError('Email atau kata sandi tidak valid.')
            } else if (message.includes('Email not confirmed')) {
                setServerError('Email pengguna belum dikonfirmasi.')
            } else {
                setServerError('Tidak dapat masuk saat ini. Periksa koneksi atau kredensial Anda.')
            }
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <section className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h1 className="text-2xl font-bold text-slate-950">Masuk</h1>
                <p className="mt-2 text-sm text-slate-600">Masuk untuk mengelola inventaris bersama.</p>

                {configurationError && (
                    <div role="alert" className="mt-4 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                        {configurationError}
                    </div>
                )}

                {serverError && (
                    <div role="alert" className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        {serverError}
                    </div>
                )}

                <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-800">Email</label>
                        <input id="email" type="email" autoComplete="email" className="h-10 w-full rounded-md border border-slate-300 px-3" {...register('email')} />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-800">Kata sandi</label>
                        <input id="password" type="password" autoComplete="current-password" className="h-10 w-full rounded-md border border-slate-300 px-3" {...register('password')} />
                        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
                    </div>
                    <button type="submit" disabled={isSubmitting || Boolean(configurationError)} className="h-10 w-full rounded-md bg-slate-900 text-sm font-medium text-white disabled:opacity-50">
                        {isSubmitting ? 'Memproses...' : 'Masuk'}
                    </button>
                </form>
            </section>
        </main>
    )
}
