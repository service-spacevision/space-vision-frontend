'use client'

import { useMemo } from 'react'
import NavigationContext from './NavigationContext'
import { useNavigationPermissions } from '@/hooks/api/usePermissions'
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
    const { navigationPermissions, loading, error } = useNavigationPermissions()

    const filteredNavigationTree = useMemo(() => {
        if (loading || error) {
            return navigationTree // Return original navigation while loading or on error
        }

        return filterNavigationByPermissions(navigationTree, navigationPermissions)
    }, [navigationTree, navigationPermissions, loading, error])

    const contextValue = {
        navigationTree,
        filteredNavigationTree,
        loading,
        error
    }

    return (
        <NavigationContext.Provider value={contextValue}>
            {children}
        </NavigationContext.Provider>
    )
}

export default NavigationProvider
