import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { apiGetProfile } from '@/services/AuthService'

interface UsePermissionsReturn {
    hasComponentPermission: (permission: string) => boolean
    hasNavigationPermission: (permission: string) => boolean
    hasApiPermission: (permission: string) => boolean
    isPermissionsLoading: boolean
    componentPermissions: string[]
    navigationPermissions: string[]
    apiPermissions: string[]
}

export function usePermissions(): UsePermissionsReturn {
    const { 
        user, 
        isAuthenticated, 
        permissionsLoading, 
        setPermissionsLoading, 
        updateUserPermissions 
    } = useAuthStore()

    // Fetch user permissions after login
    useEffect(() => {
        const fetchPermissions = async () => {
            // Check if we need to fetch permissions
            // We need permissions if:
            // 1. User is authenticated
            // 2. User exists
            // 3. User doesn't have permissions OR has empty navigation permissions
            // 4. Not currently loading permissions
            const hasEmptyPermissions = !user?.permissions || 
                                      !user?.permissions?.navigation_permissions || 
                                      user?.permissions?.navigation_permissions?.length === 0
            
            const needsPermissions = isAuthenticated && user && hasEmptyPermissions && !permissionsLoading
            
            if (needsPermissions) {
                setPermissionsLoading(true)
                try {
                    const profileResponse = await apiGetProfile()
                    const { permissions } = profileResponse.data
                    
                    updateUserPermissions({
                        component_permissions: permissions?.component_permissions || [],
                        navigation_permissions: permissions?.navigation_permissions || [],
                        api_permissions: permissions?.api_permissions || null,
                    })
                } catch (error) {
                    console.error('Failed to fetch user permissions:', error)
                    // Set empty permissions on error to prevent infinite loading
                    updateUserPermissions({
                        component_permissions: [],
                        navigation_permissions: [],
                        api_permissions: [],
                    })
                } finally {
                    setPermissionsLoading(false)
                }
            }
        }

        fetchPermissions()
    }, [isAuthenticated, user, permissionsLoading, setPermissionsLoading, updateUserPermissions])

    const componentPermissions = user?.permissions?.component_permissions || []
    const navigationPermissions = user?.permissions?.navigation_permissions || []
    const apiPermissions = user?.permissions?.api_permissions || []

    const hasComponentPermission = (permission: string): boolean => {
        return componentPermissions.includes(permission)
    }

    const hasNavigationPermission = (permission: string): boolean => {
        return navigationPermissions.includes(permission)
    }

    const hasApiPermission = (permission: string): boolean => {
        return apiPermissions.includes(permission)
    }

    return {
        hasComponentPermission,
        hasNavigationPermission,
        hasApiPermission,
        isPermissionsLoading: permissionsLoading,
        componentPermissions,
        navigationPermissions,
        apiPermissions,
    }
}

// Specific hook for component permission checking
export function useComponentPermission(permission: string): {
    hasPermission: boolean
    isLoading: boolean
} {
    const { hasComponentPermission, isPermissionsLoading } = usePermissions()
    
    return {
        hasPermission: hasComponentPermission(permission),
        isLoading: isPermissionsLoading,
    }
}

// Specific hook for navigation permission checking
export function useNavigationPermission(permission: string): {
    hasPermission: boolean
    isLoading: boolean
} {
    const { hasNavigationPermission, isPermissionsLoading } = usePermissions()
    
    return {
        hasPermission: hasNavigationPermission(permission),
        isLoading: isPermissionsLoading,
    }
}