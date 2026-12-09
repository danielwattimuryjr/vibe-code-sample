import type { InventoryListParams } from '../types/inventory'

export const inventoryKeys = {
    all: ['inventory'] as const,
    lists: () => [...inventoryKeys.all, 'list'] as const,
    list: (params: InventoryListParams) =>
        [...inventoryKeys.lists(), {
            search: params.search?.trim() ?? '',
            category: params.category ?? 'all',
            sortField: params.sortField ?? 'updated_at',
            sortDirection: params.sortDirection ?? 'desc',
            page: params.page ?? 1,
            pageSize: params.pageSize ?? 20,
        }] as const,
    details: () => [...inventoryKeys.all, 'detail'] as const,
    detail: (id: string) => [...inventoryKeys.details(), id] as const,
}
