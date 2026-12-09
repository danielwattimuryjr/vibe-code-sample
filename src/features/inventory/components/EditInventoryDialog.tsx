import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import type { InventoryItem } from '../types/inventory'
import { createInventorySchema, type CreateInventoryFormValues } from '../schemas/inventorySchema'
import { isDuplicateSkuError } from '../services/inventoryErrors'
import { useUpdateInventory } from '../hooks/useUpdateInventory'

interface EditInventoryDialogProps {
    item: InventoryItem
    open: boolean
    onClose: () => void
    onSuccess: (item: InventoryItem) => void
}

export function EditInventoryDialog({ item, open, onClose, onSuccess }: EditInventoryDialogProps) {
    const mutation = useUpdateInventory(item.id)
    const {
        register,
        handleSubmit,
        reset,
        setError,
        clearErrors,
        formState: { errors, isSubmitting },
    } = useForm<CreateInventoryFormValues>({
        resolver: zodResolver(createInventorySchema),
        defaultValues: {
            name: item.name,
            sku: item.sku,
            category: item.category ?? '',
            stock: item.stock,
            unit: item.unit,
            purchase_price: item.purchase_price ?? '',
            selling_price: item.selling_price ?? '',
            description: item.description ?? '',
        },
    })

    useEffect(() => {
        reset({
            name: item.name,
            sku: item.sku,
            category: item.category ?? '',
            stock: item.stock,
            unit: item.unit,
            purchase_price: item.purchase_price ?? '',
            selling_price: item.selling_price ?? '',
            description: item.description ?? '',
        })
    }, [item, reset])

    if (!open) return null

    async function submit(values: CreateInventoryFormValues) {
        clearErrors('root')
        try {
            const updated = await mutation.mutateAsync(values)
            reset()
            onClose()
            onSuccess(updated)
        } catch (error) {
            if (isDuplicateSkuError(error)) {
                setError('sku', { type: 'server', message: 'SKU sudah digunakan oleh barang lain.' })
                return
            }
            setError('root', { type: 'server', message: 'Perubahan gagal disimpan. Periksa koneksi atau coba lagi.' })
        }
    }

    const pending = isSubmitting || mutation.isPending

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-4">
            <section role="dialog" aria-modal="true" aria-labelledby="edit-inventory-title" className="max-h-[92vh] w-full overflow-y-auto rounded-t-xl bg-white shadow-xl sm:max-w-2xl sm:rounded-xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <h2 id="edit-inventory-title" className="text-lg font-semibold text-slate-950">Ubah Barang</h2>
                    <button type="button" onClick={onClose} disabled={pending} aria-label="Tutup" className="rounded-md px-2 py-1 text-xl text-slate-500 disabled:opacity-50">×</button>
                </div>
                <form onSubmit={handleSubmit(submit)} className="space-y-4 p-5">
                    {errors.root && <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errors.root.message}</div>}
                    <div className="grid gap-4 sm:grid-cols-2">
                        <EditField label="Nama barang" error={errors.name?.message}><input id="edit-name" aria-label="Nama barang" className="form-input" {...register('name')} /></EditField>
                        <EditField label="SKU" error={errors.sku?.message}><input id="edit-sku" aria-label="SKU" className="form-input font-mono uppercase" {...register('sku')} /></EditField>
                        <EditField label="Kategori" error={errors.category?.message}><input id="edit-category" aria-label="Kategori" className="form-input" {...register('category')} /></EditField>
                        <EditField label="Stok" error={errors.stock?.message}><input id="edit-stock" aria-label="Stok" type="number" min="0" step="1" className="form-input" {...register('stock')} /></EditField>
                        <EditField label="Satuan" error={errors.unit?.message}><input id="edit-unit" aria-label="Satuan" className="form-input" {...register('unit')} /></EditField>
                        <EditField label="Harga beli" error={errors.purchase_price?.message}><input id="edit-purchase-price" aria-label="Harga beli" type="number" min="0" step="0.01" className="form-input" {...register('purchase_price')} /></EditField>
                        <EditField label="Harga jual" error={errors.selling_price?.message}><input id="edit-selling-price" aria-label="Harga jual" type="number" min="0" step="0.01" className="form-input" {...register('selling_price')} /></EditField>
                    </div>
                    <EditField label="Deskripsi" error={errors.description?.message}><textarea id="edit-description" aria-label="Deskripsi" rows={3} className="form-input resize-y" {...register('description')} /></EditField>
                    <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onClose} disabled={pending} className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium">Batal</button>
                        <button type="submit" disabled={pending} className="h-10 rounded-md bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-50">{pending ? 'Menimpan...' : 'Simpan Perubahan'}</button>
                    </div>
                </form>
            </section>
        </div>
    )
}

function EditField({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return <div><span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>{children}{error && <p className="mt-1 text-sm text-red-600">{error}</p>}</div>
}
