import { useQuery } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { getInventoryItem } from '../services/inventoryService'

export function useInventoryItem(id: string) {
    return useQuery({
        queryKey: inventoryKeys.detail(id),
        queryFn: () => getInventoryItem(id),
        retry: false,
    })
}
