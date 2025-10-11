"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    apiGetVessels,
    apiGetVesselsByGroup,
    apiCreateVessel,
    apiUpdateVessel,
    apiDeleteVessel,
    apiGetAllVessels,
    apiGetSubscriptionPlans
} from '../_services/vesselService'
import type {
    GetVesselsParams,
    AddVesselFormData,
    UpdateVesselFormData
} from '../types'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'

// Query Keys
export const vesselKeys = {
    all: ['vessels'] as const,
    lists: () => [...vesselKeys.all, 'list'] as const,
    list: (params: GetVesselsParams) => [...vesselKeys.lists(), params] as const,
    allVessels: () => [...vesselKeys.all, 'all-vessels'] as const,
    byGroup: (groupId?: number) => [...vesselKeys.all, 'by-group', groupId] as const,
    details: () => [...vesselKeys.all, 'detail'] as const,
    detail: (id: number) => [...vesselKeys.details(), id] as const,
    subscriptionPlans: () => [...vesselKeys.all, 'subscription-plans'] as const,
}

// Get Vessels Query
export const useVessels = (params: GetVesselsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: vesselKeys.list(params),
        queryFn: () => apiGetVessels(params),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Get All Vessel Query (for filters)
export const useAllVessels = (enabled = true) => {
    return useQuery({
        queryKey: vesselKeys.allVessels(),
        queryFn: () => apiGetAllVessels(),
        enabled,
        staleTime: 1000 * 60 * 15, // 15 minutes (groups change less frequently)
        gcTime: 1000 * 60 * 30, // 30 minutes
    })
}


// Get Vessels by Group Query (for filters)
export const useVesselsByGroup = (groupId: number | undefined, enabled = true) => {
    return useQuery({
        queryKey: vesselKeys.byGroup(groupId),
        queryFn: () => {
            if (!groupId) {
                throw new Error('Group ID is required')
            }
            return apiGetVesselsByGroup(groupId)
        },
        enabled: enabled && !!groupId, // Only enable when groupId is provided
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Create Vessel Mutation
export const useCreateVessel = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: AddVesselFormData) => apiCreateVessel(data),
        onSuccess: () => {
            // Invalidate and refetch vessels
            queryClient.invalidateQueries({ queryKey: vesselKeys.lists() })
            showSuccessToast('The vessel has been created successfully.', 'Vessel Created')
        },
        onError: (error) => {
            console.error('Error creating vessel:', error)
            showErrorToast(error, 'There was an error creating the vessel.')

        },
    })
}

// Update Vessel Mutation
export const useUpdateVessel = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<UpdateVesselFormData> }) =>
            apiUpdateVessel(id, data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch vessels
            queryClient.invalidateQueries({ queryKey: vesselKeys.lists() })
            // Invalidate specific vessel detail if we have it cached
            queryClient.invalidateQueries({ queryKey: vesselKeys.detail(variables.id) })
            showSuccessToast('The vessel has been updated successfully.', 'Vessel Updated')
        },
        onError: (error) => {
            console.error('Error updating vessel:', error)
            showErrorToast(error, 'There was an error updating the vessel.')
        },
    })
}

// Delete Vessel Mutation
export const useDeleteVessel = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id: number) => apiDeleteVessel(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch vessels
            queryClient.invalidateQueries({ queryKey: vesselKeys.lists() })
            // Remove the specific vessel from cache
            queryClient.removeQueries({ queryKey: vesselKeys.detail(variables) })
            showSuccessToast('The vessel has been deleted successfully.', 'Vessel Deleted')
        },
        onError: (error) => {
            console.error('Error deleting vessel:', error)
            showErrorToast(error, 'There was an error deleting the vessel.')
        },
    })
}

// Get Subscription Plans Query
export const useSubscriptionPlans = (enabled = true) => {
    return useQuery({
        queryKey: vesselKeys.subscriptionPlans(),
        queryFn: () => apiGetSubscriptionPlans(),
        enabled,
        staleTime: 1000 * 60 * 30, // 30 minutes (plans change rarely)
        gcTime: 1000 * 60 * 60, // 1 hour
    })
}