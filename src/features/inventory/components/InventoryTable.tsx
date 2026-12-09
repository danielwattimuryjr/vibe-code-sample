import { Link } from 'react-router-dom'
import type { InventoryItem, InventorySortDirection, InventorySortField } from '../types/inventory'

interface InventoryTableProps {
    items: InventoryItem[]
    sortField: InventorySortField
    sortDirection: InventorySortDirection
    onSort: (field: InventorySortField) => void
    onDelete: (item: InventoryItem) => void
}

const currency = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 2 })
const dateTime = new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' })

function formatPrice(value: number | null) {
    return value == null ? '—' : currency.format(value)
}

function SortButton({ field, activeField, direction, label, onSort }: {
    field: InventorySortField
    activeField: InventorySortField
    direction: InventorySortDirection
    label: string
    onSort: (field: InventorySortField) => void
}) {
    const active = field === activeField
    return (
        <button type="button" onClick={() => onSort(field)} className="inline-flex items-center gap-1 font-medium hover:text-slate-950">
            {label}
            {active && <span aria-label={direction === 'asc' ? 'urut naik' : 'urut turun'}>{direction === 'asc' ? '▲' : '▼'}</span>}
        </button>
    )
}

export function InventoryTable({ items, sortField, sortDirection, onSort, onDelete }: InventoryTableProps) {
    return (
        <>
            <div className="hidden overflow-x-auto md:block">
                <table className="min-w-full border-collapse text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                            <th className="px-4 py-3"><SortButton field="name" activeField={sortField} direction={sortDirection} label="Nama" onSort={onSort} /></th>
                            <th className="px-4 py-3"><SortButton field="sku" activeField={sortField} direction={sortDirection} label="SKU" onSort={onSort} /></th>
                            <th className="px-4 py-3">Kategori</th>
                            <th className="px-4 py-3"><SortButton field="stock" activeField={sortField} direction={sortDirection} label="Stok" onSort={onSort} /></th>
                            <th className="px-4 py-3">Satuan</th>
                            <th className="px-4 py-3">Harga beli</th>
                            <th className="px-4 py-3">Harga jual</th>
                            <th className="px-4 py-3"><SortButton field="updated_at" activeField={sortField} direction={sortDirection} label="Diperbarui" onSort={onSort} /></th>
                            <th className="px-4 py-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                                <td className="px-4 py-3 font-medium text-slate-950">{item.name}</td>
                                <td className="px-4 py-3 font-mono text-xs text-slate-700">{item.sku}</td>
                                <td className="px-4 py-3">{item.category ?? '—'}</td>
                                <td className="px-4 py-3 tabular-nums">{item.stock}</td>
                                <td className="px-4 py-3">{item.unit}</td>
                                <td className="px-4 py-3 whitespace-nowrap">{formatPrice(item.purchase_price)}</td>
                                <td className="px-4 py-3 whitespace-nowrap">{formatPrice(item.selling_price)}</td>
                                <td className="px-4 py-3 whitespace-nowrap text-slate-600">{dateTime.format(new Date(item.updated_at))}</td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-2">
                                        <Link to={`/inventory/${item.id}`} className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100">
                                            Detail
                                        </Link>
                                        <button type="button" onClick={() => onDelete(item)} className="rounded-md border border-red-200 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50">Hapus</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="divide-y divide-slate-200 md:hidden">
                {items.map((item) => (
                    <article key={item.id} className="px-4 py-4">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <h2 className="font-semibold text-slate-950">{item.name}</h2>
                                <p className="mt-1 font-mono text-xs text-slate-600">{item.sku}</p>
                            </div>
                            <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">{item.stock} {item.unit}</span>
                        </div>
                        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                            <div><dt className="text-slate-500">Kategori</dt><dd>{item.category ?? '—'}</dd></div>
                            <div><dt className="text-slate-500">Diperbarui</dt><dd>{dateTime.format(new Date(item.updated_at))}</dd></div>
                            <div><dt className="text-slate-500">Harga beli</dt><dd>{formatPrice(item.purchase_price)}</dd></div>
                            <div><dt className="text-slate-500">Harga jual</dt><dd>{formatPrice(item.selling_price)}</dd></div>
                        </dl>
                        <div className="mt-3 flex gap-2">
                            <Link to={`/inventory/${item.id}`} className="inline-flex rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700">Detail</Link>
                            <button type="button" onClick={() => onDelete(item)} className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-700">Hapus</button>
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
