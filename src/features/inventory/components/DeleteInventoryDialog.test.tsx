import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DeleteInventoryDialog } from './DeleteInventoryDialog'

const mutateAsync = vi.fn()
vi.mock('../hooks/useDeleteInventory', () => ({
    useDeleteInventory: () => ({ mutateAsync, isPending: false }),
}))

const item = {
    id: 'item-1',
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
}

describe('dialog hapus barang', () => {
    it('menampilkan nama dan SKU, lalu membatalkan tanpa menghapus', () => {
        const onSuccess = vi.fn()
        render(<DeleteInventoryDialog item={item} open onClose={vi.fn()} onSuccess={onSuccess} />)

        expect(screen.getByText('Kertas A4')).toBeInTheDocument()
        expect(screen.getByText('A4-001')).toBeInTheDocument()
        fireEvent.click(screen.getByRole('button', { name: 'Batal' }))

        expect(mutateAsync).not.toHaveBeenCalled()
        expect(onSuccess).not.toHaveBeenCalled()
    })

    it('menghapus setelah konfirmasi', async () => {
        mutateAsync.mockResolvedValue(undefined)
        const onSuccess = vi.fn()
        render(<DeleteInventoryDialog item={item} open onClose={vi.fn()} onSuccess={onSuccess} />)

        fireEvent.click(screen.getByRole('button', { name: 'Hapus Barang' }))

        await waitFor(() => expect(mutateAsync).toHaveBeenCalledWith('item-1'))
        expect(onSuccess).toHaveBeenCalledWith(item)
    })

    it('menjaga dialog terbuka dan menampilkan error saat gagal', async () => {
        mutateAsync.mockRejectedValue(new Error('Barang gagal dihapus.'))
        render(<DeleteInventoryDialog item={item} open onClose={vi.fn()} onSuccess={vi.fn()} />)

        fireEvent.click(screen.getByRole('button', { name: 'Hapus Barang' }))

        expect(await screen.findByRole('alert')).toHaveTextContent('Barang gagal dihapus.')
    })
})
