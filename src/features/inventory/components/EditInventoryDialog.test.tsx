import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { EditInventoryDialog } from './EditInventoryDialog'

const mutateAsync = vi.fn()
vi.mock('../hooks/useUpdateInventory', () => ({
    useUpdateInventory: () => ({ mutateAsync, isPending: false }),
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
    description: 'Kertas putih',
    created_at: '2026-12-09T10:00:00Z',
    updated_at: '2026-12-09T10:00:00Z',
}

describe('dialog ubah barang', () => {
    it('prefill semua field dan mengirim perubahan', async () => {
        mutateAsync.mockResolvedValue({ ...item, name: 'Kertas A4 Baru' })
        const onSuccess = vi.fn()

        render(<EditInventoryDialog item={item} open onClose={vi.fn()} onSuccess={onSuccess} />)

        expect(screen.getByLabelText('Nama barang')).toHaveValue('Kertas A4')
        expect(screen.getByLabelText('SKU')).toHaveValue('A4-001')
        expect(screen.getByLabelText('Stok')).toHaveValue(12)

        fireEvent.change(screen.getByLabelText('Nama barang'), { target: { value: 'Kertas A4 Baru' } })
        fireEvent.click(screen.getByRole('button', { name: 'Simpan Perubahan' }))

        await waitFor(() => expect(mutateAsync).toHaveBeenCalled())
        expect(onSuccess).toHaveBeenCalledWith(expect.objectContaining({ name: 'Kertas A4 Baru' }))
    })

    it('menampilkan duplikat SKU pada field', async () => {
        mutateAsync.mockRejectedValue({ code: '23505', message: 'duplicate key value' })
        render(<EditInventoryDialog item={item} open onClose={vi.fn()} onSuccess={vi.fn()} />)

        fireEvent.change(screen.getByLabelText('SKU'), { target: { value: 'a4-002' } })
        fireEvent.click(screen.getByRole('button', { name: 'Simpan Perubahan' }))

        expect(await screen.findByText('SKU sudah digunakan oleh barang lain.')).toBeInTheDocument()
    })
})
