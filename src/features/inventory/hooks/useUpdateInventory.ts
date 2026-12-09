import { useMutation, useQueryClient } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { updateInventoryItem } from '../services/inventoryService'

export function useUpdateInventory(id: string) {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (value: unknown) => updateInventoryItem(id, value),
        onSuccess: async (item) => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: inventoryKeys.all }),
                queryClient.setQueryData(inventoryKeys.detail(item.id), item),
            ])
        },
    })
}
