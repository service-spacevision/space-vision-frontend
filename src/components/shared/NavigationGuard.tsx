import { ReactNode } from 'react'
import { useNavigationPermission } from '@/hooks/usePermissions'

interface NavigationGuardProps {
    permission: string
    children: ReactNode
    fallback?: ReactNode
    showLoading?: boolean
}

/**
 * Component wrapper that conditionally renders children based on navigation permissions
 * @param permission - The navigation permission string to check
 * @param children - Content to render if permission is granted
 * @param fallback - Content to render if permission is denied (optional)
 * @param showLoading - Whether to show loading state while checking permissions
 */
export function NavigationGuard({ 
    permission, 
    children, 
    fallback = null,
    showLoading = false 
}: NavigationGuardProps) {
    const { hasPermission, isLoading } = useNavigationPermission(permission)

    // Show loading state while checking permissions
    if (isLoading && showLoading) {
        return (
            <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded"></div>
            </div>
        )
    }

    // Return children if permission is granted, otherwise return fallback
    return hasPermission ? <>{children}</> : <>{fallback}</>
}

export default NavigationGuard