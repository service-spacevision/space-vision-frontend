import { useQuery } from '@tanstack/react-query'
import { apiGetLogs } from '@/services/LogService'

// Query Keys
export const logKeys = {
    all: ['logs'] as const,
    lists: () => [...logKeys.all, 'list'] as const,
    list: (params: Record<string, unknown>) => [...logKeys.lists(), params] as const,
}

// Get Logs Query
export const useLogs = <T = unknown>(params: Record<string, unknown> = {}) => {
    return useQuery({
        queryKey: logKeys.list(params),
        queryFn: () => apiGetLogs<T, Record<string, unknown>>(params),
        staleTime: 1000 * 60 * 1, // 1 minute (logs are frequently updated)
    })
}