import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { describe, expect, it, vi } from 'vitest'
import { InventoryDetailPage } from './InventoryDetailPage'

const item = {
    id: 'item-1',
    name: 'Kertas A4',
    sku: 'A4-001',
    category: 'ATK',
    stock: 12,
    unit: 'rim',
    purchase_price: 12500,
    selling_price: 15000,
    description: 'Kertas putih',
    created_at: '2026-12-09T10:00:00Z',
    updated_at: '2026-12-09T10:00:00Z',
}

vi.mock('../hooks/useInventoryItem', () => ({
    useInventoryItem: () => ({
        data: item,
        isLoading: false,
        isError: false,
        refetch: vi.fn(),
    }),
}))

vi.mock('../hooks/useUpdateInventory', () => ({
    useUpdateInventory: () => ({ mutateAsync: vi.fn(), isPending: false }),
}))

describe('halaman detail inventaris', () => {
    it('menampilkan semua detail', () => {
        const queryClient = new QueryClient()
        render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter initialEntries={['/inventory/item-1']}>
                    <Routes>
                        <Route path="/inventory/:id" element={<InventoryDetailPage />} />
                    </Routes>
                </MemoryRouter>
            </QueryClientProvider>,
        )

        expect(screen.getByRole('heading', { name: 'Kertas A4' })).toBeInTheDocument()
        expect(screen.getByText('A4-001')).toBeInTheDocument()
        expect(screen.getByText('Kertas putih')).toBeInTheDocument()
        expect(screen.getByText('12 rim')).toBeInTheDocument()
    })
})
