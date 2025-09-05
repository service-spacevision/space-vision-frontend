import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // Time in milliseconds that unused/inactive cache data remains in memory
            gcTime: 1000 * 60 * 60 * 24, // 24 hours (for persistence)
            // Time in milliseconds that the data is considered fresh
            staleTime: 1000 * 60 * 5, // 5 minutes
            // Retry failed requests
            retry: (failureCount, error: unknown) => {
                // Don't retry on 4xx errors (client errors)
                if (error && typeof error === 'object' && 'response' in error) {
                    const status = (error as { response?: { status?: number } }).response?.status
                    if (status && status >= 400 && status < 500) {
                        return false
                    }
                }
                // Retry up to 3 times for other errors
                return failureCount < 3
            },
            // Refetch on window focus
            refetchOnWindowFocus: false,
        },
        mutations: {
            // Retry failed mutations
            retry: (failureCount, error: unknown) => {
                // Don't retry on 4xx errors
                if (error && typeof error === 'object' && 'response' in error) {
                    const status = (error as { response?: { status?: number } }).response?.status
                    if (status && status >= 400 && status < 500) {
                        return false
                    }
                }
                return failureCount < 2
            },
        },
    },
})