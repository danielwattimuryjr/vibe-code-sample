export interface InventoryItem {
    id: string
    name: string
    sku: string
    category: string | null
    stock: number
    unit: string
    purchase_price: number | null
    selling_price: number | null
    description: string | null
    created_at: string
    updated_at: string
}

export interface CreateInventoryInput {
    name: string
    sku: string
    category: string | null
    stock: number
    unit: string
    purchase_price: number | null
    selling_price: number | null
    description: string | null
}

export interface UpdateInventoryInput {
    name?: string
    sku?: string
    category?: string | null
    stock?: number
    unit?: string
    purchase_price?: number | null
    selling_price?: number | null
    description?: string | null
}

export type InventorySortField = 'name' | 'sku' | 'stock' | 'updated_at'
export type InventorySortDirection = 'asc' | 'desc'

export interface InventoryListParams {
    search?: string
    category?: string
    sortField?: InventorySortField
    sortDirection?: InventorySortDirection
    page?: number
    pageSize?: number
}

export interface InventoryListResult {
    items: InventoryItem[]
    count: number
    page: number
    pageSize: number
}
