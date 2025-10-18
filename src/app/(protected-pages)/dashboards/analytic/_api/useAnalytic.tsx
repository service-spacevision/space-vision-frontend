"use client"

import { useQuery } from '@tanstack/react-query'
import { apiGetAnalytics } from '../_service/analyticService'

// Query Keys
export const analyticKeys = {
    all: ['analytics'] as const,
    data: () => [...analyticKeys.all, 'data'] as const,
}

// Get Analytics Data Query
export const useAnalytics = (enabled = true) => {
    return useQuery({
        queryKey: analyticKeys.data(),
        queryFn: () => apiGetAnalytics(),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes (analytics update periodically)
        gcTime: 1000 * 60 * 10, // 10 minutes
        refetchOnWindowFocus: true, // Refetch when user returns to window
    })
}
