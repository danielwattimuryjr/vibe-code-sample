import { describe, expect, it } from 'vitest'
import { createInventorySchema, updateInventorySchema } from './inventorySchema'

const validItem = {
    name: '  Kertas A4  ',
    sku: '  a4-001  ',
    category: '  ATK  ',
    stock: '12',
    unit: '  rim  ',
    purchase_price: '12500.50',
    selling_price: '',
    description: '  Kertas putih  ',
}

describe('skema inventaris', () => {
    it('menolak nama, SKU, dan satuan kosong atau hanya spasi', () => {
        const result = createInventorySchema.safeParse({ ...validItem, name: '   ', sku: ' ', unit: '' })
        expect(result.success).toBe(false)
    })

    it('menolak stok negatif dan pecahan', () => {
        expect(createInventorySchema.safeParse({ ...validItem, stock: '-1' }).success).toBe(false)
        expect(createInventorySchema.safeParse({ ...validItem, stock: '1.5' }).success).toBe(false)
    })

    it('menolak harga negatif', () => {
        expect(createInventorySchema.safeParse({ ...validItem, purchase_price: '-1' }).success).toBe(false)
    })

    it('menormalkan teks, SKU, stok, dan harga pilihan', () => {
        const result = createInventorySchema.parse(validItem)
        expect(result).toEqual({
            name: 'Kertas A4',
            sku: 'A4-001',
            category: 'ATK',
            stock: 12,
            unit: 'rim',
            purchase_price: 12500.5,
            selling_price: null,
            description: 'Kertas putih',
        })
    })

    it('menormalkan SKU yang sama pada update', () => {
        const result = updateInventorySchema.parse({ sku: '  a4-002  ' })
        expect(result.sku).toBe('A4-002')
    })

    it('mengubah teks pilihan kosong menjadi null', () => {
        const result = createInventorySchema.parse({
            ...validItem,
            category: '   ',
            description: '',
        })
        expect(result.category).toBeNull()
        expect(result.description).toBeNull()
    })
})
