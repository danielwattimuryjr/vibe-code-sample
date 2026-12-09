import { useState } from 'react'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useInventoryCategories } from '../hooks/useInventoryCategories'
import { useInventoryList } from '../hooks/useInventoryList'
import type { InventoryItem, InventorySortDirection, InventorySortField } from '../types/inventory'
import { CreateInventoryDialog } from './CreateInventoryDialog'
import { DeleteInventoryDialog } from './DeleteInventoryDialog'
import { InventoryTable } from './InventoryTable'

export function InventoryPage() {
    const [searchInput, setSearchInput] = useState('')
    const search = useDebouncedValue(searchInput, 300)
    const [category, setCategory] = useState('')
    const [sortField, setSortField] = useState<InventorySortField>('updated_at')
    const [sortDirection, setSortDirection] = useState<InventorySortDirection>('desc')
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(20)
    const [createOpen, setCreateOpen] = useState(false)
    const [deleteItem, setDeleteItem] = useState<InventoryItem | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    const list = useInventoryList({
        search,
        category: category || undefined,
        sortField,
        sortDirection,
        page,
        pageSize,
    })
    const categories = useInventoryCategories()

    function handleSort(field: InventorySortField) {
        if (field === sortField) {
            setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
        } else {
            setSortField(field)
            setSortDirection('asc')
        }
        setPage(1)
    }

    const result = list.data
    const totalPages = result ? Math.max(1, Math.ceil(result.count / result.pageSize)) : 1
    const rangeStart = result && result.count > 0 ? (result.page - 1) * result.pageSize + 1 : 0
    const rangeEnd = result ? Math.min(result.page * result.pageSize, result.count) : 0
    const isOutOfRange = Boolean(result && result.items.length === 0 && result.count > 0)

    return (
        <main className="mx-auto min-h-[calc(100vh-4rem)] max-w-7xl px-4 py-6 sm:px-6">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-blue-700">Inventaris</p>
                    <h1 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Daftar Barang</h1>
                </div>
                <button type="button" onClick={() => setCreateOpen(true)} className="h-10 shrink-0 rounded-md bg-slate-900 px-4 text-sm font-medium text-white">Tambah Barang</button>
            </div>

            {successMessage && (
                <div role="status" className="mb-4 flex items-center justify-between rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                    <span>{successMessage}</span>
                    <button type="button" onClick={() => setSuccessMessage(null)} className="ml-3 font-semibold" aria-label="Tutup pemberitahuan">×</button>
                </div>
            )}

            <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="grid gap-3 border-b border-slate-200 p-4 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1fr)_220px_180px]">
                    <div>
                        <label htmlFor="inventory-search" className="mb-1 block text-sm font-medium text-slate-700">Cari barang</label>
                        <input
                            id="inventory-search"
                            type="search"
                            value={searchInput}
                            onChange={(event) => {
                                setSearchInput(event.target.value)
                                setPage(1)
                            }}
                            placeholder="Nama atau SKU"
                            className="h-10 w-full rounded-md border border-slate-300 px-3"
                        />
                    </div>
                    <div>
                        <label htmlFor="inventory-category" className="mb-1 block text-sm font-medium text-slate-700">Kategori</label>
                        <select
                            id="inventory-category"
                            value={category}
                            onChange={(event) => {
                                setCategory(event.target.value)
                                setPage(1)
                            }}
                            className="h-10 w-full rounded-md border border-slate-300 px-3"
                        >
                            <option value="">Semua kategori</option>
                            {(categories.data ?? []).map((option) => <option key={option} value={option}>{option}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="inventory-page-size" className="mb-1 block text-sm font-medium text-slate-700">Per halaman</label>
                        <select
                            id="inventory-page-size"
                            value={pageSize}
                            onChange={(event) => {
                                setPageSize(Number(event.target.value))
                                setPage(1)
                            }}
                            className="h-10 w-full rounded-md border border-slate-300 px-3"
                        >
                            <option value={10}>10</option>
                            <option value={20}>20</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                    </div>
                </div>

                {list.isLoading && (
                    <div className="space-y-3 p-4" aria-label="Memuat daftar inventaris">
                        {[1, 2, 3, 4].map((item) => <div key={item} className="h-12 animate-pulse rounded-md bg-slate-100" />)}
                    </div>
                )}

                {list.isError && (
                    <div className="p-8 text-center" role="alert">
                        <p className="font-medium text-slate-900">Daftar inventaris gagal dimuat.</p>
                        <p className="mt-1 text-sm text-slate-600">Periksa koneksi dan konfigurasi Supabase, lalu coba lagi.</p>
                        <button type="button" onClick={() => list.refetch()} className="mt-4 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white">Coba lagi</button>
                    </div>
                )}

                {!list.isLoading && !list.isError && result?.items.length === 0 && result.count === 0 && (
                    <div className="p-10 text-center">
                        <p className="font-medium text-slate-900">Belum ada barang inventaris.</p>
                        <p className="mt-1 text-sm text-slate-600">Gunakan pencarian atau ubah filter untuk menampilkan data lain.</p>
                    </div>
                )}

                {isOutOfRange && (
                    <div className="p-8 text-center">
                        <p className="font-medium text-slate-900">Halaman ini tidak memiliki barang.</p>
                        <button type="button" onClick={() => setPage(1)} className="mt-3 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium">Kembali ke halaman pertama</button>
                    </div>
                )}

                {!list.isLoading && !list.isError && result && result.items.length > 0 && (
                    <>
                        <InventoryTable
                            items={result.items}
                            sortField={sortField}
                            sortDirection={sortDirection}
                            onSort={handleSort}
                            onDelete={(item) => {
                                setDeleteItem(item)
                            }}
                        />
                        <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-slate-600">Menampilkan {rangeStart}–{rangeEnd} dari {result.count} barang</p>
                            <div className="flex items-center gap-2">
                                <button type="button" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="rounded-md border border-slate-300 px-3 py-2 disabled:opacity-40">Sebelumnya</button>
                                <span className="px-1 text-slate-700">Halaman {page} dari {totalPages}</span>
                                <button type="button" disabled={page >= totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} className="rounded-md border border-slate-300 px-3 py-2 disabled:opacity-40">Berikutnya</button>
                            </div>
                        </div>
                    </>
                )}
            </section>

            <CreateInventoryDialog
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSuccess={(name) => {
                    setSuccessMessage(`Barang "${name}" berhasil ditambahkan.`)
                    setPage(1)
                }}
            />

            <DeleteInventoryDialog
                item={deleteItem}
                open={deleteItem !== null}
                onClose={() => setDeleteItem(null)}
                onSuccess={(item) => {
                    setSuccessMessage(`Barang "${item.name}" berhasil dihapus.`)
                    if (result?.items.length === 1 && page > 1) {
                        setPage((current) => Math.max(1, current - 1))
                    } else {
                        setPage(1)
                    }
                    setDeleteItem(null)
                }}
            />
        </main>
    )
}
