"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
    apiCreateOrganization, 
    apiGetOrganizations, 
    apiGetAllOrganizations,
    apiGetOrganization,
    apiUpdateOrganization, 
    apiDeleteOrganization 
} from '../_services/organizationService'
import type { 
    CreateOrganizationRequest,
    GetOrganizationsParams,
    UpdateOrganizationRequest
} from '../_services/organizationService'
import { Notification, toast } from '@/components/ui'

// Query Keys
export const organizationKeys = {
    all: ['organizations'] as const,
    lists: () => [...organizationKeys.all, 'list'] as const,
    list: (params: GetOrganizationsParams) => [...organizationKeys.lists(), params] as const,
    allOrganizations: () => [...organizationKeys.all, 'all-organizations'] as const,
    details: () => [...organizationKeys.all, 'detail'] as const,
    detail: (name: string) => [...organizationKeys.details(), name] as const,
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

// Get Single Organization Query
export const useOrganization = (name: string, enabled = true) => {
    return useQuery({
        queryKey: organizationKeys.detail(name),
        queryFn: () => apiGetOrganization(name),
        enabled: enabled && !!name,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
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
            toast.push(
                <Notification title="Success" type="success">
                    Organization created successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error creating organization:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to create organization'}
                </Notification>,
            )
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
            queryClient.invalidateQueries({ queryKey: organizationKeys.detail(variables.name) })
            toast.push(
                <Notification title="Success" type="success">
                    Organization updated successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error updating organization:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to update organization'}
                </Notification>,
            )
        },
    })
}

// Delete Organization Mutation
export const useDeleteOrganization = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => apiDeleteOrganization(id),
        onSuccess: () => {
            // Invalidate and refetch organizations
            queryClient.invalidateQueries({ queryKey: organizationKeys.lists() })
            queryClient.invalidateQueries({ queryKey: organizationKeys.allOrganizations() })
            // Remove all organization details from cache since we don't have the name
            queryClient.removeQueries({ queryKey: organizationKeys.details() })
            toast.push(
                <Notification title="Success" type="success">
                    Organization deleted successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error deleting organization:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to delete organization'}
                </Notification>,
            )
        },
    })
}