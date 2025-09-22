"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
    apiGetUserRoles, 
    apiGetGroupAccess, 
    apiUpdateGroupAccess 
} from '../_services/rolesService'
import type { UpdateGroupAccessRequest } from '../types'
import { Notification, toast } from '@/components/ui'

// Query Keys
export const userRoleKeys = {
    all: ['user-roles'] as const,
    lists: () => [...userRoleKeys.all, 'list'] as const,
    groupAccess: () => [...userRoleKeys.all, 'group-access'] as const,
    groupAccessByRole: (roleId: number) => [...userRoleKeys.groupAccess(), roleId] as const,
}

// Get User Roles Query
export const useUserRoles = (enabled = true) => {
    return useQuery({
        queryKey: userRoleKeys.lists(),
        queryFn: () => apiGetUserRoles(),
        enabled,
        staleTime: 1000 * 60 * 15, // 15 minutes (roles change less frequently)
        gcTime: 1000 * 60 * 30, // 30 minutes
    })
}

// Get Group Access by Role Query
export const useGroupAccessByRole = (roleId: number, enabled = true) => {
    return useQuery({
        queryKey: userRoleKeys.groupAccessByRole(roleId),
        queryFn: () => apiGetGroupAccess(roleId),
        enabled: enabled && !!roleId,
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Update Group Access Mutation
export const useUpdateGroupAccess = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ roleId, data }: { roleId: number; data: UpdateGroupAccessRequest }) => 
            apiUpdateGroupAccess(roleId, data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch group access for the specific role
            queryClient.invalidateQueries({ 
                queryKey: userRoleKeys.groupAccessByRole(variables.roleId) 
            })
            toast.push(
                <Notification title="Success" type="success">
                    Group access updated successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error updating group access:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to update group access'}
                </Notification>,
            )
        },
    })
}