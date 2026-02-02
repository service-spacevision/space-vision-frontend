'use client'

import { ReactNode } from 'react'
import { useNavigationPermission } from '@/hooks/usePermissions'
import AccessDenied from './AccessDenied'

interface NavigationPermissionGuardProps {
    permission: string
    children: ReactNode
    fallback?: ReactNode
    showLoading?: boolean
}

/**
 * Component wrapper that conditionally renders children based on navigation permissions
 * Use this for page-level access control
 * 
 * @param permission - The navigation permission string to check
 * @param children - Content to render if permission is granted
 * @param fallback - Content to render if permission is denied (defaults to AccessDenied)
 * @param showLoading - Whether to show loading state while checking permissions
 */
export function NavigationPermissionGuard({ 
    permission, 
    children, 
    fallback,
    showLoading = true 
}: NavigationPermissionGuardProps) {
    const { hasPermission, isLoading } = useNavigationPermission(permission)

    // Show loading state while checking permissions
    if (isLoading && showLoading) {
        return (
            <div className="animate-pulse p-6">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 w-1/3"></div>
                <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
            </div>
        )
    }

    // Return children if permission is granted, otherwise return fallback or AccessDenied
    if (!hasPermission) {
        return fallback || <AccessDenied permission={permission} />
    }

    return <>{children}</>
}

export default NavigationPermissionGuard