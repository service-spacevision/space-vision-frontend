"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiGeneratePins, apiGetAllPins } from '../_services/pinService'
import type { GeneratePinRequest } from '../types'

// Query Keys
export const pinKeys = {
    all: ['pins'] as const,
    lists: () => [...pinKeys.all, 'list'] as const,
}

// Get All PINs Query
export const useAllPins = (enabled = true) => {
    return useQuery({
        queryKey: pinKeys.lists(),
        queryFn: () => apiGetAllPins(),
        enabled,
        staleTime: 1000 * 30, // 30 seconds (PINs should be fresh)
        gcTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: true, // Refetch when user returns to window
    })
}

// Generate PINs Mutation
export const useGeneratePins = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: GeneratePinRequest) => apiGeneratePins(data),
        onSuccess: () => {
            // Invalidate and refetch pins to get the latest data
            queryClient.invalidateQueries({ queryKey: pinKeys.lists() })
        },
        onError: (error) => {
            console.error('Error generating PINs:', error)
        },
    })
}
