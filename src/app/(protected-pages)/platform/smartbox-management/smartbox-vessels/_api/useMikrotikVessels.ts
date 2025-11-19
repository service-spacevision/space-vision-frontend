"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
    apiGetMikrotikVessels,
    apiCreateMikrotikVessel,
    apiUpdateMikrotikVessel,
    apiDeleteMikrotikVessel,
    apiSyncMikrotikUsers
} from '../_services/mikrotikVesselsService'
import {
    type CreateMikrotikVesselRequest,
    type UpdateMikrotikVesselRequest,
    type GetMikrotikVesselsParams
} from '../types'

// Query Keys
export const mikrotikVesselKeys = {
    all: ['mikrotik-vessels'] as const,
    lists: () => [...mikrotikVesselKeys.all, 'list'] as const,
    list: (params: GetMikrotikVesselsParams) => [...mikrotikVesselKeys.lists(), params] as const,
}

// Get Mikrotik Vessels Query with pagination and filters
export const useMikrotikVessels = (params: GetMikrotikVesselsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: mikrotikVesselKeys.list(params),
        queryFn: () => apiGetMikrotikVessels(params),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Create Mikrotik Vessel Mutation
export const useCreateMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (vesselData: CreateMikrotikVesselRequest) => apiCreateMikrotikVessel(vesselData),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikVesselKeys.all 
            })
        },
        onError: (error) => {
            console.error('Error creating Mikrotik vessel:', error)
        },
    })
}

// Update Mikrotik Vessel Mutation
export const useUpdateMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ vesselName, data }: { vesselName: string; data: UpdateMikrotikVesselRequest }) => 
            apiUpdateMikrotikVessel(vesselName, data),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikVesselKeys.all 
            })
        },
        onError: (error) => {
            console.error('Error updating Mikrotik vessel:', error)
        },
    })
}

// Delete Mikrotik Vessel Mutation
export const useDeleteMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (vesselName: string) => apiDeleteMikrotikVessel(vesselName),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikVesselKeys.all 
            })
        },
        onError: (error) => {
            console.error('Error deleting Mikrotik vessel:', error)
        },
    })
}

// Sync Mikrotik Users Mutation
export const useSyncMikrotikUsers = () => {
    return useMutation({
        mutationFn: (vesselId: string) => apiSyncMikrotikUsers(vesselId),
        onError: (error) => {
            console.error('Error syncing Mikrotik users:', error)
        },
    })
}