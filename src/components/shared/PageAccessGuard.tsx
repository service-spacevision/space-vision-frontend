'use client'

import { ReactNode } from 'react'
import { usePageAccess } from '@/hooks/usePageAccess'
import { Spinner } from '@/components/ui'

interface PageAccessGuardProps {
    children: ReactNode
    pageKey?: string
    loadingComponent?: ReactNode
}

/**
 * Component to protect a page based on navigation permissions
 * Automatically redirects users without permission to their first accessible page
 * 
 * Usage:
 * ```tsx
 * <PageAccessGuard pageKey="nav_dashboard_analytic">
 *   <YourPageContent />
 * </PageAccessGuard>
 * ```
 */
export function PageAccessGuard({ children, pageKey, loadingComponent }: PageAccessGuardProps) {
    const { hasAccess, isChecking } = usePageAccess(pageKey)

    // Show loading state while checking permissions
    if (isChecking) {
        return (
            loadingComponent || (
                <div className="flex items-center justify-center h-screen">
                    <Spinner size={40} />
                </div>
            )
        )
    }

    // Only render children if user has access
    // If no access, the redirect will happen in the hook
    return hasAccess ? <>{children}</> : null
}
