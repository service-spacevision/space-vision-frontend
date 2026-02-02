import { useMutation, useQueryClient } from '@tanstack/react-query'
import { customerKeys } from './useCustomers'

type Customer = {
    id: string
    name: string
    email: string
}

type UpdateCustomerData = {
    id: string
    name?: string
    email?: string
}

/**
 * Example of optimistic updates with TanStack Query
 * This immediately updates the UI before the server responds
 */
export const useOptimisticUpdateCustomer = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (data: UpdateCustomerData) => {
            // Simulate API call
            const response = await fetch(`/api/customers/${data.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })
            return response.json()
        },
        
        // Optimistic update - runs immediately when mutation is called
        onMutate: async (newCustomerData) => {
            // Cancel any outgoing refetches so they don't overwrite our optimistic update
            await queryClient.cancelQueries({ queryKey: customerKeys.all })

            // Snapshot the previous value
            const previousCustomers = queryClient.getQueryData(customerKeys.lists())

            // Optimistically update the cache
            queryClient.setQueriesData(
                { queryKey: customerKeys.lists() },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (old: any) => {
                    if (!old?.list) return old
                    
                    return {
                        ...old,
                        list: old.list.map((customer: Customer) =>
                            customer.id === newCustomerData.id
                                ? { ...customer, ...newCustomerData }
                                : customer
                        ),
                    }
                }
            )

            // Return a context object with the snapshotted value
            return { previousCustomers }
        },

        // If the mutation fails, use the context returned from onMutate to roll back
        onError: (err, newCustomerData, context) => {
            if (context?.previousCustomers) {
                queryClient.setQueryData(customerKeys.lists(), context.previousCustomers)
            }
        },

        // Always refetch after error or success to ensure we have the latest data
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: customerKeys.all })
        },
    })
}

/**
 * Example of optimistic delete
 */
export const useOptimisticDeleteCustomer = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (customerId: string) => {
            const response = await fetch(`/api/customers/${customerId}`, {
                method: 'DELETE',
            })
            return response.json()
        },

        onMutate: async (customerId) => {
            await queryClient.cancelQueries({ queryKey: customerKeys.all })

            const previousCustomers = queryClient.getQueryData(customerKeys.lists())

            // Optimistically remove the customer
            queryClient.setQueriesData(
                { queryKey: customerKeys.lists() },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (old: any) => {
                    if (!old?.list) return old
                    
                    return {
                        ...old,
                        list: old.list.filter((customer: Customer) => customer.id !== customerId),
                        total: old.total - 1,
                    }
                }
            )

            return { previousCustomers }
        },

        onError: (err, customerId, context) => {
            if (context?.previousCustomers) {
                queryClient.setQueryData(customerKeys.lists(), context.previousCustomers)
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: customerKeys.all })
        },
    })
}