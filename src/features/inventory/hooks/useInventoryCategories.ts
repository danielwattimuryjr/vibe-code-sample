import { useQuery } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { listInventoryCategories } from '../services/inventoryService'

export function useInventoryCategories() {
    return useQuery({
        queryKey: [...inventoryKeys.all, 'categories'],
        queryFn: listInventoryCategories,
    })
}
