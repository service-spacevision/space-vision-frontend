import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiGetCustomerLog, apiGetCustomers } from '@/services/CustomersService'

// Query Keys
export const customerKeys = {
    all: ['customers'] as const,
    lists: () => [...customerKeys.all, 'list'] as const,
    list: (params: Record<string, unknown>) => [...customerKeys.lists(), params] as const,
    logs: () => [...customerKeys.all, 'logs'] as const,
    log: (params: Record<string, unknown>) => [...customerKeys.logs(), params] as const,
}

// Get Customers Query
export const useCustomers = <T = any>(params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: customerKeys.list(params),
        queryFn: () => apiGetCustomers<T, Record<string, unknown>>(params),
        staleTime: 1000 * 60 * 5, // 5 minutes
    })
}

// Get Customer Log Query
export const useCustomerLog = <T = any>(params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: customerKeys.log(params),
        queryFn: () => apiGetCustomerLog<T, Record<string, unknown>>(params),
        staleTime: 1000 * 60 * 2, // 2 minutes
    })
}