'use client'

import { useMemo } from 'react'
import { NavigationTree } from '@/@types/navigation'
import { useNavigationPermissions } from '@/hooks/api/usePermissions'
import { filterNavigationByPermissions } from '@/utils/navigationPermissions'
import navigationConfig from '@/configs/navigation.config'

interface UseFilteredNavigationReturn {
    filteredNavigation: NavigationTree[]
    loading: boolean
    error: string | null
    refetch: () => Promise<void>
}

/**
 * Hook that provides filtered navigation based on user permissions
 * @param userId - Optional user ID to fetch permissions for
 * @returns Filtered navigation items based on user permissions
 */
export function useFilteredNavigation(userId?: string): UseFilteredNavigationReturn {
    const { navigationPermissions, loading, error, refetch } = useNavigationPermissions(userId)

    const filteredNavigation = useMemo(() => {
        if (loading || error) {
            return []
        }

        return filterNavigationByPermissions(navigationConfig, navigationPermissions)
    }, [navigationPermissions, loading, error])

    return {
        filteredNavigation,
        loading,
        error,
        refetch
    }
}

export default useFilteredNavigation