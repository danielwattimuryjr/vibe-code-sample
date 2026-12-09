import { getSupabaseClient } from '../../../lib/supabase/client'
import { parseCreateInventory, parseUpdateInventory } from '../schemas/inventorySchema'
import type {
    CreateInventoryInput,
    InventoryItem,
    InventoryListParams,
    InventoryListResult,
    UpdateInventoryInput,
} from '../types/inventory'
import type { InventoryDatabaseRow } from '../types/database'
import { InventoryError, mapInventorySupabaseError } from './inventoryErrors'

function toInventoryItem(row: InventoryDatabaseRow): InventoryItem {
    const purchasePrice = row.purchase_price == null ? null : Number(row.purchase_price)
    const sellingPrice = row.selling_price == null ? null : Number(row.selling_price)

    if (
        (purchasePrice != null && !Number.isFinite(purchasePrice)) ||
        (sellingPrice != null && !Number.isFinite(sellingPrice))
    ) {
        throw new InventoryError('Data harga dari Supabase tidak valid.')
    }

    return {
        id: row.id,
        name: row.name,
        sku: row.sku,
        category: row.category,
        stock: row.stock,
        unit: row.unit,
        purchase_price: purchasePrice,
        selling_price: sellingPrice,
        description: row.description,
        created_at: row.created_at,
        updated_at: row.updated_at,
    }
}

export async function listInventory(params: InventoryListParams = {}): Promise<InventoryListResult> {
    const page = Math.max(1, Math.floor(params.page ?? 1))
    const pageSize = Math.min(100, Math.max(1, Math.floor(params.pageSize ?? 20)))
    const sortField = params.sortField ?? 'updated_at'
    const sortDirection = params.sortDirection ?? 'desc'
    const search = params.search?.trim()
    const category = params.category?.trim()
    const from = (page - 1) * pageSize
    const to = from + pageSize - 1

    let query = getSupabaseClient()
        .from('inventory_items')
        .select('*', { count: 'exact' })

    if (search) {
        query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%`)
    }
    if (category) {
        query = query.eq('category', category)
    }

    const { data, count, error } = await query
        .order(sortField, { ascending: sortDirection === 'asc' })
        .order('id', { ascending: true })
        .range(from, to)

    if (error) throw mapInventorySupabaseError(error)

    const rows = (data ?? []) as unknown as InventoryDatabaseRow[]
    return {
        items: rows.map(toInventoryItem),
        count: count ?? 0,
        page,
        pageSize,
    }
}

export async function listInventoryCategories(): Promise<string[]> {
    const { data, error } = await getSupabaseClient()
        .from('inventory_items')
        .select('category')
        .not('category', 'is', null)
        .order('category', { ascending: true })

    if (error) throw mapInventorySupabaseError(error)

    const categories = new Set<string>()
    for (const row of (data ?? []) as Array<{ category: string | null }>) {
        const category = row.category?.trim()
        if (category) categories.add(category)
    }

    return [...categories].sort((a, b) => a.localeCompare(b, 'id'))
}

export async function getInventoryItem(id: string): Promise<InventoryItem> {
    const { data, error } = await getSupabaseClient()
        .from('inventory_items')
        .select('*')
        .eq('id', id)
        .single()

    if (error) throw mapInventorySupabaseError(error)
    return toInventoryItem(data as unknown as InventoryDatabaseRow)
}

export async function createInventoryItem(value: unknown): Promise<InventoryItem> {
    const input = parseCreateInventory(value)
    const { data, error } = await getSupabaseClient()
        .from('inventory_items')
        .insert(input as CreateInventoryInput)
        .select('*')
        .single()

    if (error) throw mapInventorySupabaseError(error)
    return toInventoryItem(data as unknown as InventoryDatabaseRow)
}

export async function updateInventoryItem(id: string, value: unknown): Promise<InventoryItem> {
    const input = parseUpdateInventory(value)
    const { data, error } = await getSupabaseClient()
        .from('inventory_items')
        .update(input as UpdateInventoryInput)
        .eq('id', id)
        .select('*')
        .single()

    if (error) throw mapInventorySupabaseError(error)
    return toInventoryItem(data as unknown as InventoryDatabaseRow)
}

export async function deleteInventoryItem(id: string): Promise<void> {
    const { error } = await getSupabaseClient()
        .from('inventory_items')
        .delete()
        .eq('id', id)

    if (error) throw mapInventorySupabaseError(error)
}
