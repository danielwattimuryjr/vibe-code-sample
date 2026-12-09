import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { isDuplicateSkuError } from '../services/inventoryErrors'
import { createInventorySchema, type CreateInventoryFormValues } from '../schemas/inventorySchema'
import { useCreateInventory } from '../hooks/useCreateInventory'

interface CreateInventoryDialogProps {
    open: boolean
    onClose: () => void
    onSuccess: (name: string) => void
}

export function CreateInventoryDialog({ open, onClose, onSuccess }: CreateInventoryDialogProps) {
    const mutation = useCreateInventory()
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
            name: '',
            sku: '',
            category: '',
            stock: 0,
            unit: '',
            purchase_price: '',
            selling_price: '',
            description: '',
        },
    })

    useEffect(() => {
        if (!open) return

        function handleEscape(event: KeyboardEvent) {
            if (event.key === 'Escape' && !mutation.isPending) onClose()
        }

        window.addEventListener('keydown', handleEscape)
        return () => window.removeEventListener('keydown', handleEscape)
    }, [mutation.isPending, open, onClose])

    if (!open) return null

    async function submit(values: CreateInventoryFormValues) {
        clearErrors('root')
        try {
            const item = await mutation.mutateAsync(values)
            reset()
            onClose()
            onSuccess(item.name)
        } catch (error) {
            if (isDuplicateSkuError(error)) {
                setError('sku', { type: 'server', message: 'SKU sudah digunakan oleh barang lain.' })
                return
            }
            setError('root', {
                type: 'server',
                message: 'Barang gagal ditambahkan. Periksa koneksi atau coba lagi.',
            })
        }
    }

    const pending = isSubmitting || mutation.isPending

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 sm:items-center sm:p-4" role="presentation">
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-inventory-title"
                className="max-h-[92vh] w-full overflow-y-auto rounded-t-xl bg-white shadow-xl sm:max-w-2xl sm:rounded-xl"
            >
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <h2 id="create-inventory-title" className="text-lg font-semibold text-slate-950">Tambah Barang</h2>
                    <button type="button" onClick={onClose} disabled={pending} className="rounded-md px-2 py-1 text-xl text-slate-500 hover:bg-slate-100 disabled:opacity-50" aria-label="Tutup">×</button>
                </div>

                <form onSubmit={handleSubmit(submit)} className="space-y-4 p-5">
                    {errors.root && <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errors.root.message}</div>}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Nama barang" error={errors.name?.message}>
                            <input id="create-name" aria-label="Nama barang" className="form-input" {...register('name')} />
                        </Field>
                        <Field label="SKU" error={errors.sku?.message}>
                            <input id="create-sku" aria-label="SKU" className="form-input font-mono uppercase" {...register('sku')} />
                        </Field>
                        <Field label="Kategori" error={errors.category?.message}>
                            <input id="create-category" aria-label="Kategori" className="form-input" {...register('category')} />
                        </Field>
                        <Field label="Stok" error={errors.stock?.message}>
                            <input id="create-stock" aria-label="Stok" type="number" min="0" step="1" className="form-input" {...register('stock')} />
                        </Field>
                        <Field label="Satuan" error={errors.unit?.message}>
                            <input id="create-unit" aria-label="Satuan" className="form-input" placeholder="pcs, box, kg" {...register('unit')} />
                        </Field>
                        <Field label="Harga beli" error={errors.purchase_price?.message}>
                            <input id="create-purchase-price" aria-label="Harga beli" type="number" min="0" step="0.01" className="form-input" {...register('purchase_price')} />
                        </Field>
                        <Field label="Harga jual" error={errors.selling_price?.message}>
                            <input id="create-selling-price" aria-label="Harga jual" type="number" min="0" step="0.01" className="form-input" {...register('selling_price')} />
                        </Field>
                    </div>

                    <Field label="Deskripsi" error={errors.description?.message}>
                        <textarea id="create-description" aria-label="Deskripsi" rows={3} className="form-input resize-y" {...register('description')} />
                    </Field>

                    <div className="flex flex-col-reverse gap-2 border-t border-slate-200 pt-4 sm:flex-row sm:justify-end">
                        <button type="button" onClick={onClose} disabled={pending} className="h-10 rounded-md border border-slate-300 px-4 text-sm font-medium text-slate-700 disabled:opacity-50">Batal</button>
                        <button type="submit" disabled={pending} className="h-10 rounded-md bg-slate-900 px-4 text-sm font-medium text-white disabled:opacity-50">
                            {pending ? 'Menambahkan...' : 'Simpan Barang'}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">{label}</label>
            {children}
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    )
}
