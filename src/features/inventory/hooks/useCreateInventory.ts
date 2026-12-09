import { useMutation, useQueryClient } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { createInventoryItem } from '../services/inventoryService'

export function useCreateInventory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (value: unknown) => createInventoryItem(value),
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: inventoryKeys.all }),
            ])
        },
    })
}
