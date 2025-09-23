'use client'

import { useState, useEffect, useCallback } from 'react'
import PermissionService, { Permission, PermissionResponse } from '@/services/PermissionService'

interface UsePermissionsReturn {
    permissions: Permission[]
    navigationPermissions: Permission[]
    componentPermissions: Permission[]
    loading: boolean
    error: string | null
    hasPermission: (permissionName: string) => boolean
    refetch: () => Promise<void>
}

/**
 * Custom hook for managing user permissions
 * @param userId - Optional user ID to fetch permissions for
 * @returns UsePermissionsReturn
 */
export function usePermissions(userId?: string): UsePermissionsReturn {
    const [permissions, setPermissions] = useState<Permission[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const fetchPermissions = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)
            
            const response: PermissionResponse = await PermissionService.getPermissionsByUserId(userId)
            
            if (response.success) {
                setPermissions(response.data)
            } else {
                setError('Failed to fetch permissions')
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred while fetching permissions')
        } finally {
            setLoading(false)
        }
    }, [userId])

    useEffect(() => {
        fetchPermissions()
    }, [fetchPermissions])

    const hasPermission = useCallback((permissionName: string): boolean => {
        return PermissionService.hasPermission(permissions, permissionName)
    }, [permissions])

    const navigationPermissions = PermissionService.getNavigationPermissions(permissions)
    const componentPermissions = PermissionService.getComponentPermissions(permissions)

    return {
        permissions,
        navigationPermissions,
        componentPermissions,
        loading,
        error,
        hasPermission,
        refetch: fetchPermissions
    }
}

/**
 * Hook specifically for checking navigation permissions
 * @param userId - Optional user ID to fetch permissions for
 * @returns Object with navigation-specific permission utilities
 */
export function useNavigationPermissions(userId?: string) {
    const { navigationPermissions, loading, error, hasPermission, refetch } = usePermissions(userId)

    return {
        navigationPermissions,
        loading,
        error,
        hasNavigationPermission: hasPermission,
        refetch
    }
}

/**
 * Hook specifically for checking component permissions
 * @param userId - Optional user ID to fetch permissions for
 * @returns Object with component-specific permission utilities
 */
export function useComponentPermissions(userId?: string) {
    const { componentPermissions, loading, error, hasPermission, refetch } = usePermissions(userId)

    return {
        componentPermissions,
        loading,
        error,
        hasComponentPermission: hasPermission,
        refetch
    }
}