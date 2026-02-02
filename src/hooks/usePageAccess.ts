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
        // Always start with checking state when permissions are loading
        if (isPermissionsLoading) {
            setIsChecking(true)
            return
        }

        // Use a small delay to ensure permissions are fully processed
        // This helps with race conditions during page reload
        const permissionCheckTimeout = setTimeout(() => {
            // Determine the navigation key for this page
            const navKey = pageKey || getNavigationKeyFromPath(navigationConfig, pathname)
            
            // Log for debugging
            console.log('Checking page access for:', pathname, 'with navigation key:', navKey)

            if (!navKey) {
                // If we can't find a navigation key, allow access (might be a public or special page)
                console.log('No navigation key found for path, allowing access:', pathname)
                setHasAccess(true)
                setIsChecking(false)
                return
            }

            // Check if user has permission for this page
            const userHasAccess = navigationPermissions.includes(navKey)
            
            // Log for debugging
            console.log('User has access to', navKey, ':', userHasAccess, 
                        'Navigation permissions:', navigationPermissions.length)

            if (!userHasAccess) {
                // User doesn't have access, find first accessible route
                const firstAccessibleRoute = getFirstAccessibleRoute(navigationConfig, navigationPermissions)
                
                if (firstAccessibleRoute) {
                    // Redirect to first accessible route
                    console.log('Redirecting to first accessible route:', firstAccessibleRoute)
                    router.replace(firstAccessibleRoute)
                } else {
                    // No accessible routes found, redirect to access denied or sign out
                    console.log('No accessible routes found, redirecting to access denied')
                    router.replace('/access-denied')
                }
                
                setHasAccess(false)
            } else {
                setHasAccess(true)
            }

            setIsChecking(false)
        }, 100) // Small delay to ensure permissions state is stable

        return () => clearTimeout(permissionCheckTimeout)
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
