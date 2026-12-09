import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useInventoryItem } from '../hooks/useInventoryItem'
import type { InventoryItem } from '../types/inventory'
import { EditInventoryDialog } from './EditInventoryDialog'
import { DeleteInventoryDialog } from './DeleteInventoryDialog'

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 2 })
const dateTime = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'medium' })

function DetailRow({ label, value }: { label: string; value: string }) {
    return <div className="border-b border-slate-100 py-3 last:border-0"><dt className="text-sm text-slate-500">{label}</dt><dd className="mt-1 font-medium text-slate-950">{value}</dd></div>
}

export function InventoryDetailPage() {
    const { id } = useParams<{ id: string }>()
    const detail = useInventoryItem(id ?? '')
    const navigate = useNavigate()
    const [editOpen, setEditOpen] = useState(false)
    const [deleteOpen, setDeleteOpen] = useState(false)
    const [displayItem, setDisplayItem] = useState<InventoryItem | null>(null)

    if (detail.isLoading) return <main className="mx-auto max-w-4xl px-4 py-8"><div className="h-64 animate-pulse rounded-xl bg-slate-100" aria-label="Memuat detail barang" /></main>

    if (detail.isError) {
        const message = detail.error instanceof Error ? detail.error.message : ''
        const notFound = message.includes('tidak ditemukan')
        return (
            <main className="mx-auto max-w-4xl px-4 py-10">
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                    <h1 className="text-xl font-bold text-slate-950">{notFound ? 'Barang Tidak Ditemukan' : 'Detail tidak dapat dimuat'}</h1>
                    <p className="mt-2 text-sm text-slate-600">{notFound ? 'Barang ini sudah dihapus atau ID tidak valid.' : 'Periksa koneksi lalu coba lagi.'}</p>
                    <div className="mt-5 flex justify-center gap-2">
                        {!notFound && <button type="button" onClick={() => detail.refetch()} className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">Coba lagi</button>}
                        <Link to="/" className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium">Kembali ke daftar</Link>
                    </div>
                </div>
            </main>
        )
    }

    const item = displayItem ?? detail.data
    if (!item) return null

    return (
        <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-4xl px-4 py-6 sm:px-6">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">← Kembali ke daftar</Link>
            <div className="mt-4 flex items-center justify-between gap-4">
                <div><p className="text-sm text-slate-500">Detail Barang</p><h1 className="mt-1 text-2xl font-bold text-slate-950">{item.name}</h1></div>
                <div className="flex gap-2">
                    <button type="button" onClick={() => setEditOpen(true)} className="h-10 rounded-md bg-slate-900 px-4 text-sm font-medium text-white">Ubah Barang</button>
                    <button type="button" onClick={() => setDeleteOpen(true)} className="h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 hover:bg-slate-100">Hapus Barang</button>
                </div>
            </div>

            <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <dl className="grid gap-x-8 sm:grid-cols-2">
                    <DetailRow label="Nama" value={item.name} />
                    <DetailRow label="SKU" value={item.sku} />
                    <DetailRow label="Kategori" value={item.category ?? '—'} />
                    <DetailRow label="Stok" value={`${item.stock} ${item.unit}`} />
                    <DetailRow label="Satuan" value={item.unit} />
                    <DetailRow label="Harga beli" value={item.purchase_price == null ? '—' : currency.format(item.purchase_price)} />
                    <DetailRow label="Harga jual" value={item.selling_price == null ? '—' : currency.format(item.selling_price)} />
                    <DetailRow label="Dibuat" value={dateTime.format(new Date(item.created_at))} />
                    <DetailRow label="Diperbarui" value={dateTime.format(new Date(item.updated_at))} />
                    <DetailRow label="Deskripsi" value={item.description?.trim() || '—'} />
                </dl>
            </section>

            <EditInventoryDialog item={item} open={editOpen} onClose={() => setEditOpen(false)} onSuccess={(updated) => setDisplayItem(updated)} />
            <DeleteInventoryDialog
                item={item}
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
                onSuccess={() => navigate('/')}
            />
        </main>
    )
}
