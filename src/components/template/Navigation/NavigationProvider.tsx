'use client'

import { useMemo } from 'react'
import NavigationContext from './NavigationContext'
import { usePermissions } from '@/hooks/usePermissions'
import { filterNavigationByPermissions } from '@/utils/navigationPermissions'

import type { NavigationTree } from '@/@types/navigation'
import type { CommonProps } from '@/@types/common'

interface NavigationProviderProps extends CommonProps {
    navigationTree: NavigationTree[]
}

const NavigationProvider = ({
    navigationTree,
    children,
}: NavigationProviderProps) => {
    const { navigationPermissions, isPermissionsLoading } = usePermissions()

    const filteredNavigationTree = useMemo(() => {
        if (isPermissionsLoading) {
            return navigationTree // Return original navigation while loading
        }

        return filterNavigationByPermissions(navigationTree, navigationPermissions)
    }, [navigationTree, navigationPermissions, isPermissionsLoading])

    const contextValue = {
        navigationTree,
        filteredNavigationTree,
        loading: isPermissionsLoading,
        error: null // We handle errors in the usePermissions hook
    }

    return (
        <NavigationContext.Provider value={contextValue}>
            {children}
        </NavigationContext.Provider>
    )
}

export default NavigationProvider
