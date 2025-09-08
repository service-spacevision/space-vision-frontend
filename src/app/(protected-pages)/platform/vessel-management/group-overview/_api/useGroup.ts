"use client"

import { useQuery, useMutation, useQueryClient, useInfiniteQuery } from '@tanstack/react-query'
import { 
    apiCreateVesselGroup, 
    apiGetVesselGroups, 
    apiUpdateVesselGroup, 
    apiDeleteVesselGroup 
} from '../_services/groupService'
import type { 
    CreateVesselGroupRequest,
    GetVesselGroupsParams
} from '../types'

// Query Keys
export const vesselGroupKeys = {
    all: ['vessel-groups'] as const,
    lists: () => [...vesselGroupKeys.all, 'list'] as const,
    list: (params: GetVesselGroupsParams) => [...vesselGroupKeys.lists(), params] as const,
    details: () => [...vesselGroupKeys.all, 'detail'] as const,
    detail: (id: number) => [...vesselGroupKeys.details(), id] as const,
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

// Infinite Query for Paginated Data
export const useVesselGroupsInfinite = (params: Omit<GetVesselGroupsParams, 'page'> = {}) => {
    return useInfiniteQuery({
        queryKey: [...vesselGroupKeys.lists(), 'infinite', params],
        queryFn: ({ pageParam = 1 }) =>
            apiGetVesselGroups({ ...params, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            const { pagination } = lastPage
            if (!pagination) return undefined
            const hasNextPage = pagination.page * pagination.pageSize < pagination.total
            return hasNextPage ? pagination.page + 1 : undefined
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Create Vessel Group Mutation
export const useCreateVesselGroup = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: CreateVesselGroupRequest) => apiCreateVesselGroup(data),
        onSuccess: () => {
            // Invalidate and refetch vessel groups
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
        },
        onError: (error) => {
            console.error('Error creating vessel group:', error)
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
            // Invalidate and refetch vessel groups
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
            // Invalidate specific group detail if we have it cached
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.detail(variables.id) })
        },
        onError: (error) => {
            console.error('Error updating vessel group:', error)
        },
    })
}

// Delete Vessel Group Mutation
export const useDeleteVesselGroup = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => apiDeleteVesselGroup(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch vessel groups
            queryClient.invalidateQueries({ queryKey: vesselGroupKeys.lists() })
            // Remove the specific group from cache
            queryClient.removeQueries({ queryKey: vesselGroupKeys.detail(variables) })
        },
        onError: (error) => {
            console.error('Error deleting vessel group:', error)
        },
    })
}