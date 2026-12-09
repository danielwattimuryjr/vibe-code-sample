import { useMutation, useQueryClient } from '@tanstack/react-query'
import { inventoryKeys } from '../queries/inventoryKeys'
import { deleteInventoryItem } from '../services/inventoryService'

export function useDeleteInventory() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => deleteInventoryItem(id),
        onSuccess: async (_result, id) => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: inventoryKeys.all }),
                queryClient.removeQueries({ queryKey: inventoryKeys.detail(id), exact: true }),
            ])
        },
    })
}
