import { ReactNode } from 'react'
import { useComponentPermission } from '@/hooks/usePermissions'

interface PermissionGuardProps {
    permission: string
    children: ReactNode
    fallback?: ReactNode
    showLoading?: boolean
}

/**
 * Component wrapper that conditionally renders children based on component permissions
 * @param permission - The component permission string to check
 * @param children - Content to render if permission is granted
 * @param fallback - Content to render if permission is denied (optional)
 * @param showLoading - Whether to show loading state while checking permissions
 */
export function PermissionGuard({ 
    permission, 
    children, 
    fallback = null,
    showLoading = true 
}: PermissionGuardProps) {
    const { hasPermission, isLoading } = useComponentPermission(permission)

    // Show loading state while checking permissions
    if (isLoading && showLoading) {
        return (
            <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
            </div>
        )
    }

    // Return children if permission is granted, otherwise return fallback
    return hasPermission ? <>{children}</> : <>{fallback}</>
}

export default PermissionGuard