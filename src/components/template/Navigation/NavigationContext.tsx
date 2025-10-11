'use client'

import { createContext, useContext } from 'react'
import type { NavigationTree } from '@/@types/navigation'

type NavigationContextType = {
    navigationTree: NavigationTree[]
    filteredNavigationTree: NavigationTree[]
    loading: boolean
    error: string | null
}

const NavigationContext = createContext<NavigationContextType>({
    navigationTree: [],
    filteredNavigationTree: [],
    loading: false,
    error: null
})

export const useNavigation = () => {
    const context = useContext(NavigationContext)
    if (!context) {
        throw new Error('useNavigation must be used within a NavigationProvider')
    }
    return context
}

export default NavigationContext
