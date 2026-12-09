import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CreateInventoryDialog } from './CreateInventoryDialog'

const mutateAsync = vi.fn()

vi.mock('../hooks/useCreateInventory', () => ({
    useCreateInventory: () => ({ mutateAsync, isPending: false }),
}))

describe('dialog tambah barang', () => {
    it('menolak pengiriman tanpa nama, SKU, dan satuan', async () => {
        render(<CreateInventoryDialog open onClose={vi.fn()} onSuccess={vi.fn()} />)

        fireEvent.click(screen.getByRole('button', { name: 'Simpan Barang' }))

        expect(await screen.findByText('Nama barang wajib diisi')).toBeInTheDocument()
        expect(screen.getByText('SKU wajib diisi')).toBeInTheDocument()
        expect(screen.getByText('Satuan wajib diisi')).toBeInTheDocument()
    })

    it('menampilkan pesan duplikat SKU dan mempertahankan isian', async () => {
        mutateAsync.mockRejectedValue({ code: '23505', message: 'duplicate key value' })

        render(<CreateInventoryDialog open onClose={vi.fn()} onSuccess={vi.fn()} />)

        fireEvent.change(screen.getByLabelText('Nama barang'), { target: { value: 'Kertas A4' } })
        fireEvent.change(screen.getByLabelText('SKU'), { target: { value: 'a4-001' } })
        fireEvent.change(screen.getByLabelText('Satuan'), { target: { value: 'rim' } })
        fireEvent.click(screen.getByRole('button', { name: 'Simpan Barang' }))

        expect(await screen.findByText('SKU sudah digunakan oleh barang lain.')).toBeInTheDocument()
        expect(screen.getByLabelText('Nama barang')).toHaveValue('Kertas A4')
    })

    it('mengirim stok nol sebagai nilai bawaan', async () => {
        mutateAsync.mockResolvedValue({ name: 'Kertas A4' })
        const onSuccess = vi.fn()

        render(<CreateInventoryDialog open onClose={vi.fn()} onSuccess={onSuccess} />)

        fireEvent.change(screen.getByLabelText('Nama barang'), { target: { value: 'Kertas A4' } })
        fireEvent.change(screen.getByLabelText('SKU'), { target: { value: 'a4-001' } })
        fireEvent.change(screen.getByLabelText('Satuan'), { target: { value: 'rim' } })
        fireEvent.click(screen.getByRole('button', { name: 'Simpan Barang' }))

        await waitFor(() => expect(mutateAsync).toHaveBeenCalled())
        expect(onSuccess).toHaveBeenCalledWith('Kertas A4')
    })
})
