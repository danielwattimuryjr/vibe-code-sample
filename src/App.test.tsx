import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AuthProvider } from './features/auth/contexts/AuthContext'
import { AppRouter } from './app/router/AppRouter'

describe('Aplikasi inventaris', () => {
    it('mengalihkan pengguna tanpa sesi ke halaman masuk', async () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <AuthProvider>
                    <AppRouter />
                </AuthProvider>
            </MemoryRouter>,
        )

        expect(await screen.findByRole('heading', { name: 'Masuk' })).toBeInTheDocument()
        expect(screen.getByText(/Konfigurasi Supabase belum lengkap/i)).toBeInTheDocument()
    })
})
