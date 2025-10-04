'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    apiGetPermissions,
    apiGetVesselGroups,
    apiGetRoles,
    apiGetRole,
    apiCreateRole,
    apiUpdateRole,
    apiDeleteRole
} from '../_services/roleService'
import { CreateRoleRequest, UpdateRoleRequest, RolesPaginationParams } from '../types'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'

// Import user role keys from group permissions module to invalidate cross-module cache
const userRoleKeys = {
    all: ['user-roles'] as const,
    lists: () => [...userRoleKeys.all, 'list'] as const,
}

// Query Keys
export const roleKeys = {
    all: ['roles'] as const,
    lists: () => [...roleKeys.all, 'list'] as const,
    roles: () => [...roleKeys.all, 'roles'] as const,
    permissions: () => [...roleKeys.all, 'permissions'] as const,
    vesselGroups: () => [...roleKeys.all, 'vessel-groups'] as const,
    details: () => [...roleKeys.all, 'detail'] as const,
    detail: (id: number) => [...roleKeys.details(), id] as const,
} as const

// Permissions Query
export const usePermissions = (enabled = true) => {
    return useQuery({
        queryKey: roleKeys.permissions(),
        queryFn: () => apiGetPermissions(true),
        select: (data) => data.data,
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Vessel Groups Query
export const useVesselGroups = (enabled = true) => {
    return useQuery({
        queryKey: roleKeys.vesselGroups(),
        queryFn: () => apiGetVesselGroups(true),
        select: (data) => data.data,
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Roles Query
export const useRoles = (params?: RolesPaginationParams, enabled = true) => {
    return useQuery({
        queryKey: [...roleKeys.roles(), params],
        queryFn: () => apiGetRoles(params),
        select: (data) => ({
            data: data.data,
            pagination: data.pagination
        }),
        enabled,
        staleTime: 1000 * 60 * 1, // 1 minute
        gcTime: 1000 * 60 * 5, // 5 minutes
    })
}

// Single Role Query
export const useRole = (id: number, enabled = true) => {
    return useQuery({
        queryKey: roleKeys.detail(id),
        queryFn: () => apiGetRole(id),
        select: (data) => data.data,
        enabled: enabled && id > 0,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Create Role Mutation
export const useCreateRole = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (roleData: CreateRoleRequest) => apiCreateRole(roleData),
        onSuccess: () => {
            // Invalidate and refetch roles
            queryClient.invalidateQueries({ queryKey: roleKeys.roles() })
            // Also invalidate user roles cache used in group permissions module
            queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() })
            showSuccessToast('The role has been created successfully.', 'Role Created')
        },
        onError: (error: Error) => {
            console.error('Error creating role:', error)
            showErrorToast(error, 'There was an error creating the role.')
        },
    })
}

// Update Role Mutation
export const useUpdateRole = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: UpdateRoleRequest }) => 
            apiUpdateRole(id, data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch roles
            queryClient.invalidateQueries({ queryKey: roleKeys.roles() })
            // Invalidate specific role detail if we have it cached
            queryClient.invalidateQueries({ queryKey: roleKeys.detail(variables.id) })
            // Also invalidate user roles cache used in group permissions module
            queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() })
            showSuccessToast('The role has been updated successfully.', 'Role Updated')
        },
        onError: (error: Error) => {
            console.error('Error updating role:', error)
            showErrorToast(error, 'There was an error updating the role.')
        },
    })
}

// Delete Role Mutation
export const useDeleteRole = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => apiDeleteRole(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch roles
            queryClient.invalidateQueries({ queryKey: roleKeys.roles() })
            // Remove the specific role from cache
            queryClient.removeQueries({ queryKey: roleKeys.detail(variables) })
            // Also invalidate user roles cache used in group permissions module
            queryClient.invalidateQueries({ queryKey: userRoleKeys.lists() })
            showSuccessToast('The role has been deleted successfully.', 'Role Deleted')
        },
        onError: (error: Error) => {
            console.error('Error deleting role:', error)
            showErrorToast(error, 'There was an error deleting the role.')
        },
    })
}