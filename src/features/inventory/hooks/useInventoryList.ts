import { useQuery } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { listInventory } from '../services/inventoryService'
import type { InventoryListParams } from '../types/inventory'

export function useInventoryList(params: InventoryListParams) {
    return useQuery({
        queryKey: inventoryKeys.list(params),
        queryFn: () => listInventory(params),
    })
}
