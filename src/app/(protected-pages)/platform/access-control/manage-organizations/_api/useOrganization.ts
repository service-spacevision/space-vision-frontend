"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
    apiCreateOrganization, 
    apiGetOrganizations, 
    apiGetAllOrganizations,
    apiUpdateOrganization, 
    apiDeleteOrganization 
} from '../_services/organizationService'
import type { 
    CreateOrganizationRequest,
    GetOrganizationsParams,
    UpdateOrganizationRequest
} from '../_services/organizationService'

// Query Keys
export const organizationKeys = {
    all: ['organizations'] as const,
    lists: () => [...organizationKeys.all, 'list'] as const,
    list: (params: GetOrganizationsParams) => [...organizationKeys.lists(), params] as const,
    allOrganizations: () => [...organizationKeys.all, 'all-organizations'] as const,
    details: () => [...organizationKeys.all, 'detail'] as const,
    detail: (id: number) => [...organizationKeys.details(), id] as const,
}

// Get Organizations Query
export const useOrganizations = (params: GetOrganizationsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: organizationKeys.list(params),
        queryFn: () => apiGetOrganizations(params),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Get All Organizations Query (for filters)
export const useAllOrganizations = (enabled = true) => {
    return useQuery({
        queryKey: organizationKeys.allOrganizations(),
        queryFn: () => apiGetAllOrganizations(),
        enabled,
        staleTime: 1000 * 60 * 15, // 15 minutes (organizations change less frequently)
        gcTime: 1000 * 60 * 30, // 30 minutes
    })
}

// Create Organization Mutation
export const useCreateOrganization = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: CreateOrganizationRequest) => apiCreateOrganization(data),
        onSuccess: () => {
            // Invalidate and refetch organizations
            queryClient.invalidateQueries({ queryKey: organizationKeys.lists() })
            queryClient.invalidateQueries({ queryKey: organizationKeys.allOrganizations() })
        },
        onError: (error) => {
            console.error('Error creating organization:', error)
        },
    })
}

// Update Organization Mutation
export const useUpdateOrganization = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: UpdateOrganizationRequest) => apiUpdateOrganization(data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch organizations
            queryClient.invalidateQueries({ queryKey: organizationKeys.lists() })
            queryClient.invalidateQueries({ queryKey: organizationKeys.allOrganizations() })
            // Invalidate specific organization detail if we have it cached
            queryClient.invalidateQueries({ queryKey: organizationKeys.detail(variables.id) })
        },
        onError: (error) => {
            console.error('Error updating organization:', error)
        },
    })
}

// Delete Organization Mutation
export const useDeleteOrganization = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => apiDeleteOrganization(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch organizations
            queryClient.invalidateQueries({ queryKey: organizationKeys.lists() })
            queryClient.invalidateQueries({ queryKey: organizationKeys.allOrganizations() })
            // Remove the specific organization from cache
            queryClient.removeQueries({ queryKey: organizationKeys.detail(variables) })
        },
        onError: (error) => {
            console.error('Error deleting organization:', error)
        },
    })
}