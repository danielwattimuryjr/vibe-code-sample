import { describe, expect, it } from 'vitest'
import { isDuplicateSkuError, mapInventorySupabaseError } from './inventoryErrors'

describe('pemetaan kesalahan inventaris', () => {
    it('mengenali dan menerjemahkan duplikat SKU', () => {
        expect(isDuplicateSkuError({ code: '23505', message: 'duplicate key value' })).toBe(true)

        const error = mapInventorySupabaseError({
            code: '23505',
            message: 'duplicate key value violates unique constraint "inventory_items_sku_unique"',
            details: 'Key (upper(trim(sku)))=(A4-001) already exists.',
            hint: '',
        })

        expect(error.message).toBe('SKU sudah digunakan oleh barang lain.')
    })

    it('mengenali barang yang tidak ditemukan', () => {
        const error = mapInventorySupabaseError({
            code: 'PGRST116',
            message: 'Cannot coerce the result',
            details: '0 rows',
            hint: '',
        })
        expect(error.message).toBe('Barang tidak ditemukan.')
    })
})
