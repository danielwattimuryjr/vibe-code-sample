import { z } from 'zod'
import type { CreateInventoryInput, UpdateInventoryInput } from '../types/inventory'
import {
    normalizeOptionalText,
    normalizePrice,
    normalizeSku,
    normalizeStock,
    trimText,
} from '../utils/normalization'

const requiredText = (message: string) =>
    z.preprocess(trimText, z.string({ error: message }).min(1, message))

const optionalText = z.preprocess(normalizeOptionalText, z.string().nullable())

const stockSchema = z.preprocess(
    normalizeStock,
    z.number({ error: 'Stok harus berupa angka bulat' }).int('Stok harus berupa angka bulat').min(0, 'Stok tidak boleh negatif'),
)

const priceSchema = z.preprocess(
    normalizePrice,
    z.number({ error: 'Harga harus berupa angka' }).min(0, 'Harga tidak boleh negatif').nullable(),
)

const inventoryFields = {
    name: requiredText('Nama barang wajib diisi'),
    sku: z.preprocess(normalizeSku, z.string({ error: 'SKU wajib diisi' }).min(1, 'SKU wajib diisi')),
    category: optionalText,
    stock: stockSchema,
    unit: requiredText('Satuan wajib diisi'),
    purchase_price: priceSchema,
    selling_price: priceSchema,
    description: optionalText,
}

export const createInventorySchema = z.object(inventoryFields)

export const updateInventorySchema = z.object({
    name: inventoryFields.name.optional(),
    sku: inventoryFields.sku.optional(),
    category: inventoryFields.category.optional(),
    stock: inventoryFields.stock.optional(),
    unit: inventoryFields.unit.optional(),
    purchase_price: inventoryFields.purchase_price.optional(),
    selling_price: inventoryFields.selling_price.optional(),
    description: inventoryFields.description.optional(),
})

export type CreateInventoryFormValues = z.input<typeof createInventorySchema>
export type UpdateInventoryFormValues = z.input<typeof updateInventorySchema>

export function parseCreateInventory(value: unknown): CreateInventoryInput {
    return createInventorySchema.parse(value) as CreateInventoryInput
}

export function parseUpdateInventory(value: unknown): UpdateInventoryInput {
    return updateInventorySchema.parse(value) as UpdateInventoryInput
}
