'use client'

import { useMemo } from 'react'
import { NavigationTree } from '@/@types/navigation'
import { usePermissions } from '@/hooks/usePermissions'
import { filterNavigationByPermissions } from '@/utils/navigationPermissions'
import navigationConfig from '@/configs/navigation.config'

interface UseFilteredNavigationReturn {
    filteredNavigation: NavigationTree[]
    loading: boolean
    error: string | null
}

/**
 * Hook that provides filtered navigation based on user permissions
 * @returns Filtered navigation items based on user permissions
 */
export function useFilteredNavigation(): UseFilteredNavigationReturn {
    const { navigationPermissions, isPermissionsLoading } = usePermissions()

    const filteredNavigation = useMemo(() => {
        if (isPermissionsLoading) {
            return []
        }

        return filterNavigationByPermissions(navigationConfig, navigationPermissions)
    }, [navigationPermissions, isPermissionsLoading])

    return {
        filteredNavigation,
        loading: isPermissionsLoading,
        error: null, // We handle errors in the usePermissions hook
    }
}

export default useFilteredNavigation