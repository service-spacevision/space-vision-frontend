'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { usePermissions } from '@/hooks/usePermissions'
import { getNavigationKeyFromPath, getFirstAccessibleRoute } from '@/utils/routePermissions'
import navigationConfig from '@/configs/navigation.config'

interface UsePageAccessReturn {
    hasAccess: boolean
    isChecking: boolean
}

/**
 * Hook to check if user has access to the current page
 * Automatically redirects to first accessible page if user doesn't have permission
 * 
 * @param pageKey - Optional: The navigation key for the current page. If not provided, it will be inferred from pathname
 * @returns Object with access status and loading state
 */
export function usePageAccess(pageKey?: string): UsePageAccessReturn {
    const router = useRouter()
    const pathname = usePathname()
    const { navigationPermissions, isPermissionsLoading } = usePermissions()
    const [hasAccess, setHasAccess] = useState(true)
    const [isChecking, setIsChecking] = useState(true)

    useEffect(() => {
        // Wait for permissions to load
        if (isPermissionsLoading) {
            setIsChecking(true)
            return
        }

        // Determine the navigation key for this page
        const navKey = pageKey || getNavigationKeyFromPath(navigationConfig, pathname)

        if (!navKey) {
            // If we can't find a navigation key, allow access (might be a public or special page)
            setHasAccess(true)
            setIsChecking(false)
            return
        }

        // Check if user has permission for this page
        const userHasAccess = navigationPermissions.includes(navKey)

        if (!userHasAccess) {
            // User doesn't have access, find first accessible route
            const firstAccessibleRoute = getFirstAccessibleRoute(navigationConfig, navigationPermissions)
            
            if (firstAccessibleRoute) {
                // Redirect to first accessible route
                router.replace(firstAccessibleRoute)
            } else {
                // No accessible routes found, redirect to access denied or sign out
                router.replace('/access-denied')
            }
            
            setHasAccess(false)
        } else {
            setHasAccess(true)
        }

        setIsChecking(false)
    }, [pathname, pageKey, navigationPermissions, isPermissionsLoading, router])

    return {
        hasAccess,
        isChecking,
    }
}

/**
 * Hook specifically for checking access to a specific navigation key
 * Does NOT redirect, just returns access status
 * 
 * @param navKey - The navigation key to check
 * @returns Object with access status and loading state
 */
export function useHasNavigationAccess(navKey: string): UsePageAccessReturn {
    const { navigationPermissions, isPermissionsLoading } = usePermissions()
    
    const hasAccess = navigationPermissions.includes(navKey)

    return {
        hasAccess,
        isChecking: isPermissionsLoading,
    }
}
