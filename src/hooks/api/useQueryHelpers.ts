import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'

/**
 * Utility hook for common query operations
 */
export const useQueryHelpers = () => {
    const queryClient = useQueryClient()

    // Invalidate queries by key pattern
    const invalidateQueries = useCallback((queryKey: string[]) => {
        queryClient.invalidateQueries({ queryKey })
    }, [queryClient])

    // Remove queries from cache
    const removeQueries = useCallback((queryKey: string[]) => {
        queryClient.removeQueries({ queryKey })
    }, [queryClient])

    // Update query data optimistically
    const updateQueryData = useCallback(<T>(queryKey: string[], updater: (oldData: T | undefined) => T) => {
        queryClient.setQueryData(queryKey, updater)
    }, [queryClient])

    // Prefetch data
    const prefetchQuery = useCallback(
        async <T>(queryKey: string[], queryFn: () => Promise<T>) => {
            await queryClient.prefetchQuery({
                queryKey,
                queryFn,
            })
        },
        [queryClient]
    )

    // Get cached data without subscribing
    const getCachedData = useCallback(<T>(queryKey: string[]): T | undefined => {
        return queryClient.getQueryData(queryKey)
    }, [queryClient])

    // Check if query is loading
    const isQueryLoading = useCallback((queryKey: string[]): boolean => {
        const query = queryClient.getQueryState(queryKey)
        return query?.status === 'pending'
    }, [queryClient])

    return {
        invalidateQueries,
        removeQueries,
        updateQueryData,
        prefetchQuery,
        getCachedData,
        isQueryLoading,
    }
}