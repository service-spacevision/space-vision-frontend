"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
    apiCreateVesselGroup, 
    apiGetVesselGroups, 
    apiGetAllVesselGroups,
    apiUpdateVesselGroup, 
    apiDeleteVesselGroup,
    apiGetGroupedVessels
} from '../_services/groupService'
import type { 
    CreateVesselGroupRequest,
    GetVesselGroupsParams,
    GetGroupedVesselsParams
} from '../types'
import { Notification, toast } from '@/components/ui'

// Query Keys
export const vesselGroupKeys = {
    all: ['vessel-groups'] as const,
    lists: () => [...vesselGroupKeys.all, 'list'] as const,
    list: (params: GetVesselGroupsParams) => [...vesselGroupKeys.lists(), params] as const,
    allGroups: () => [...vesselGroupKeys.all, 'all-groups'] as const,
    details: () => [...vesselGroupKeys.all, 'detail'] as const,
    detail: (id: number) => [...vesselGroupKeys.details(), id] as const,
    groupedVessels: () => [...vesselGroupKeys.all, 'grouped-vessels'] as const,
    groupedVesselsList: (params: GetGroupedVesselsParams) => [...vesselGroupKeys.groupedVessels(), params] as const,
}

// Get Vessel Groups Query
export const useVesselGroups = (params: GetVesselGroupsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: vesselGroupKeys.list(params),
        queryFn: () => apiGetVesselGroups(params),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Get All Vessel Groups Query (for filters)
export const useAllVesselGroups = (enabled = true) => {
    return useQuery({
        queryKey: vesselGroupKeys.allGroups(),
        queryFn: () => apiGetAllVesselGroups(),
        enabled,
        staleTime: 1000 * 60 * 15, // 15 minutes (groups change less frequently)
        gcTime: 1000 * 60 * 30, // 30 minutes
    })
}

// Create Vessel Group Mutation
export const useCreateVesselGroup = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: CreateVesselGroupRequest) => apiCreateVesselGroup(data),
        onSuccess: () => {
            // Invalidate and refetch vessel groups and grouped vessels
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.groupedVessels() })
            toast.push(
                <Notification title="Success" type="success">
                    Vessel group created successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error creating vessel group:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to create vessel group'}
                </Notification>,
            )
        },
    })
}

// Update Vessel Group Mutation
export const useUpdateVesselGroup = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<CreateVesselGroupRequest> }) => 
            apiUpdateVesselGroup(id, data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch vessel groups and grouped vessels
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.groupedVessels() })
            // Invalidate specific group detail if we have it cached
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.detail(variables.id) })
            toast.push(
                <Notification title="Success" type="success">
                    Vessel group updated successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error updating vessel group:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to update vessel group'}
                </Notification>,
            )
        },
    })
}

// Delete Vessel Group Mutation
export const useDeleteVesselGroup = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => apiDeleteVesselGroup(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch vessel groups and grouped vessels
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.groupedVessels() })
            // Remove the specific group from cache
            queryClient.removeQueries({ queryKey: vesselGroupKeys.detail(variables) })
            toast.push(
                <Notification title="Success" type="success">
                    Vessel group deleted successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error deleting vessel group:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to delete vessel group'}
                </Notification>,
            )
        },
    })
}

// Get Grouped Vessels Query
export const useGroupedVessels = (params: GetGroupedVesselsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: vesselGroupKeys.groupedVesselsList(params),
        queryFn: () => apiGetGroupedVessels(params),
        enabled,
        staleTime: 1000 * 60 * 3, // 3 minutes (vessels might change more frequently)
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}