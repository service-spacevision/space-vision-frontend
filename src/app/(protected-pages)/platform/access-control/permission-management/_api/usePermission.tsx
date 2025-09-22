import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import permissionService from '../_services/PermissionService'
import type { 
    CreatePermissionRequest, 
    UpdatePermissionRequest, 
    GetPermissionsParams,
    Permission 
} from '../_services/PermissionService'
import { Notification, toast } from '@/components/ui'

// Query Keys
export const permissionKeys = {
    all: ['permissions'] as const,
    lists: () => [...permissionKeys.all, 'list'] as const,
    list: (params?: GetPermissionsParams) => [...permissionKeys.lists(), params] as const,
    details: () => [...permissionKeys.all, 'detail'] as const,
    detail: (id: number) => [...permissionKeys.details(), id] as const,
}

// Hooks for fetching permissions
export function usePermissions(params?: GetPermissionsParams) {
    return useQuery({
        queryKey: permissionKeys.list(params),
        queryFn: () => permissionService.getPermissions(params),
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
    })
}

export function usePermission(id: number) {
    return useQuery({
        queryKey: permissionKeys.detail(id),
        queryFn: () => permissionService.getPermissionById(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
    })
}

// Hooks for mutating permissions
export function useCreatePermission() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: CreatePermissionRequest) => permissionService.createPermission(data),
        onSuccess: () => {
            // Invalidate and refetch permissions list
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
            toast.push(
                <Notification title="Success" type="success">
                    Permission created successfully.
                </Notification>,
            )
        },

        onError: (error) => {
            console.error('Error creating permission:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to create permission'}
                </Notification>,
            )
        },
    })
}

export function useUpdatePermission() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (data: UpdatePermissionRequest) => permissionService.updatePermission(data),
        onSuccess: (data, variables) => {
            // Invalidate and refetch permissions list
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
            // Invalidate the specific permission detail
            queryClient.invalidateQueries({ queryKey: permissionKeys.detail(variables.id) })
            toast.push(
                <Notification title="Success" type="success">
                    Permission updated successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error updating permission:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to update permission'}
                </Notification>,
            )
        },
    })
}

export function useDeletePermission() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (id: number) => permissionService.deletePermission(id),
        onSuccess: (data, variables) => {
            // Invalidate and refetch permissions list
            queryClient.invalidateQueries({ queryKey: permissionKeys.lists() })
            // Remove the specific permission from cache
            queryClient.removeQueries({ queryKey: permissionKeys.detail(variables) })
            toast.push(
                <Notification title="Success" type="success">
                    Permission deleted successfully.
                </Notification>,
            )
        },
        onError: (error) => {
            console.error('Error deleting permission:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error.message || 'Failed to delete permission'}
                </Notification>,
            )
        },
    })
}

// Optimistic updates helper (optional)
export function useOptimisticPermissionUpdate() {
    const queryClient = useQueryClient()
    
    const optimisticallyUpdatePermission = (updatedPermission: Permission) => {
        // Update the permission in the list
        queryClient.setQueryData(
            permissionKeys.lists(),
            (oldData: { success: boolean; data: Permission[] } | undefined) => {
                if (!oldData?.data) return oldData
                
                const updatedData = oldData.data.map((permission: Permission) =>
                    permission.id === updatedPermission.id ? updatedPermission : permission
                )
                
                return {
                    ...oldData,
                    data: updatedData
                }
            }
        )
        
        // Update the specific permission detail
        queryClient.setQueryData(
            permissionKeys.detail(updatedPermission.id),
            { success: true, data: updatedPermission }
        )
        
    }
    
    return { optimisticallyUpdatePermission }
}