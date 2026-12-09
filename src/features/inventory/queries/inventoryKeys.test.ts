import { describe, expect, it } from 'vitest'
import { inventoryKeys } from './inventoryKeys'

describe('inventaris query keys', () => {
    it('memuat semua parameter daftar secara deterministik', () => {
        expect(inventoryKeys.list({
            search: ' kertas ',
            category: 'ATK',
            sortField: 'stock',
            sortDirection: 'asc',
            page: 3,
            pageSize: 50,
        })).toEqual([
            'inventory',
            'list',
            {
                search: 'kertas',
                category: 'ATK',
                sortField: 'stock',
                sortDirection: 'asc',
                page: 3,
                pageSize: 50,
            },
        ])
    })

    it('menghasilkan kunci detail berdasarkan id', () => {
        expect(inventoryKeys.detail('item-123')).toEqual(['inventory', 'detail', 'item-123'])
    })
})
