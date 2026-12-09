import { useEffect, useState } from 'react'
import type { InventoryItem } from '../types/inventory'
import { useDeleteInventory } from '../hooks/useDeleteInventory'

interface DeleteInventoryDialogProps {
    item: InventoryItem | null
    open: boolean
    onClose: () => void
    onSuccess: (item: InventoryItem) => void
}

export function DeleteInventoryDialog({ item, open, onClose, onSuccess }: DeleteInventoryDialogProps) {
    const mutation = useDeleteInventory()
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    useEffect(() => {
        if (!open) return

        function handleEscape(event: KeyboardEvent) {
            if (event.key === 'Escape' && !mutation.isPending) {
                setErrorMessage(null)
                onClose()
            }
        }

        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [mutation.isPending, open, onClose])

    if (!open || !item) return null
    const targetItem = item

    function closeDialog() {
        setErrorMessage(null)
        onClose()
    }

    async function confirmDelete() {
        setErrorMessage(null)
        try {
            await mutation.mutateAsync(targetItem.id)
            closeDialog()
            onSuccess(targetItem)
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Barang gagal dihapus.'
            setErrorMessage(message)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
            <section role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description" className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
                <h2 id="delete-title" className="text-lg font-bold text-slate-950">Hapus Barang?</h2>
                <p id="delete-description" className="mt-3 text-sm text-slate-600">
                    Anda akan menghapus <strong className="text-slate-950">{item.name}</strong> dengan SKU <strong className="font-mono text-slate-950">{item.sku}</strong>. Tindakan ini tidak dapat dibatalkan.
                </p>
                {errorMessage && <div role="alert" className="mt-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMessage}</div>}
                <div className="mt-5 flex justify-end gap-2">
                    <button type="button" onClick={closeDialog} disabled={mutation.isPending} className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium disabled:opacity-50">Batal</button>
                    <button type="button" onClick={confirmDelete} disabled={mutation.isPending} className="h-10 rounded-md bg-red-600 px-4 text-sm font-medium text-white disabled:opacity-50">
                        {mutation.isPending ? 'Menghapus...' : 'Hapus Barang'}
                    </button>
                </div>
            </section>
        </div>
    )
}
