import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { InventoryPage } from './InventoryPage'

vi.mock('../hooks/useInventoryCategories', () => ({
    useInventoryCategories: () => ({ data: ['ATK', 'Elektronik'] }),
}))

vi.mock('../hooks/useInventoryList', () => ({
    useInventoryList: () => ({
        data: {
            items: [{
                id: '1',
                name: 'Kertas A4',
                sku: 'A4-001',
                category: 'ATK',
                stock: 12,
                unit: 'rim',
                purchase_price: 12500,
                selling_price: 15000,
                description: null,
                created_at: '2026-12-09T10:00:00Z',
                updated_at: '2026-12-09T10:00:00Z',
            }],
            count: 1,
            page: 1,
            pageSize: 20,
        },
        isLoading: false,
        isError: false,
        refetch: vi.fn(),
    }),
}))

describe('halaman daftar inventaris', () => {
    it('menampilkan tabel, filter, dan rentang hasil', () => {
        const queryClient = new QueryClient()

        render(
            <MemoryRouter>
                <QueryClientProvider client={queryClient}>
                    <InventoryPage />
                </QueryClientProvider>
            </MemoryRouter>,
        )

        expect(screen.getByRole('heading', { name: 'Daftar Barang' })).toBeInTheDocument()
        expect(screen.getAllByText('Kertas A4').length).toBeGreaterThan(0)
        expect(screen.getByLabelText('Cari barang')).toBeInTheDocument()
        expect(screen.getByLabelText('Kategori')).toBeInTheDocument()
        expect(screen.getByText('Menampilkan 1–1 dari 1 barang')).toBeInTheDocument()
    })
})
