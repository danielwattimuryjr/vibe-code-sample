import { describe, expect, it } from 'vitest'
import { normalizeOptionalText, normalizePrice, normalizeSku, normalizeStock } from './normalization'

describe('normalisasi inventaris', () => {
    it('menormalkan SKU menjadi huruf kapital tanpa spasi tepi', () => {
        expect(normalizeSku('  a4-001  ')).toBe('A4-001')
    })

    it('mengubah pilihan kosong menjadi null', () => {
        expect(normalizeOptionalText('   ')).toBeNull()
        expect(normalizeOptionalText('')).toBeNull()
    })

    it('menormalkan harga kosong dan stok kosong', () => {
        expect(normalizePrice('')).toBeNull()
        expect(normalizeStock('')).toBeUndefined()
    })
})
