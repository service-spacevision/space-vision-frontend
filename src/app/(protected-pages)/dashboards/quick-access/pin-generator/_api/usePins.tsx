"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiGeneratePins, apiGetAllPins, apiGetMikrotikVessels, apiGetMikrotikProfilesAndServers } from '../_services/pinService'
import type { GeneratePinRequest, GetPinsParams } from '../types'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'

// Query Keys
export const pinKeys = {
    all: ['pins'] as const,
    lists: () => [...pinKeys.all, 'list'] as const,
    list: (params?: GetPinsParams) => [...pinKeys.lists(), params] as const,
    mikrotikVessels: ['mikrotik-vessels'] as const,
    mikrotikProfilesAndServers: (vesselId: number) => ['mikrotik-profiles-servers', vesselId] as const,
}

// Get All PINs Query with pagination support
export const useAllPins = (params?: GetPinsParams, enabled = true) => {
    return useQuery({
        queryKey: pinKeys.list(params),
        queryFn: () => apiGetAllPins(params),
        enabled,
        staleTime: 1000 * 30, // 30 seconds (PINs should be fresh)
        gcTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: true, // Refetch when user returns to window
    })
}

// Get Mikrotik Vessels Query
export const useMikrotikVessels = (enabled = true) => {
    return useQuery({
        queryKey: pinKeys.mikrotikVessels,
        queryFn: () => apiGetMikrotikVessels(),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes (vessels don't change often)
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Get Mikrotik Profiles and Servers Query
export const useMikrotikProfilesAndServers = (vesselId: number | undefined, enabled = false) => {
    return useQuery({
        queryKey: vesselId ? pinKeys.mikrotikProfilesAndServers(vesselId) : ['mikrotik-profiles-servers', 0],
        queryFn: () => {
            if (!vesselId) {
                throw new Error('Vessel ID is required')
            }
            return apiGetMikrotikProfilesAndServers(vesselId)
        },
        enabled: enabled && !!vesselId,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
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
            // Notification here
        showSuccessToast('PINs generated successfully.', 'Success')

        },
        onError: (error) => {
            console.error('Error generating PINs:', error)
            showErrorToast(error || 'Failed to generate PINs', 'Error')
        },
    })
}
