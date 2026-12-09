export interface InventoryDatabaseRow {
    id: string
    name: string
    sku: string
    category: string | null
    stock: number
    unit: string
    purchase_price: number | string | null
    selling_price: number | string | null
    description: string | null
    created_at: string
    updated_at: string
}

export interface InventoryDatabaseInsert {
    name: string
    sku: string
    category: string | null
    stock: number
    unit: string
    purchase_price: number | null
    selling_price: number | null
    description: string | null
}

export type InventoryDatabaseUpdate = Partial<InventoryDatabaseInsert>
