'use client'

import { createContext, useContext } from 'react'
import { useAuthStore } from '@/store/authStore'
import type { User } from '@/@types/auth'

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

type AuthProviderProps = {
    children: React.ReactNode
}

const AuthProvider = ({ children }: AuthProviderProps) => {
    const { user, isAuthenticated, isLoading, clearAllStores } = useAuthStore()

    const logout = () => {
        // Clear all stores including persisted ones
        clearAllStores()
        // Redirect to sign-in page
        window.location.href = '/sign-in'
    }

    return (
        <AuthContext.Provider 
            value={{
                user,
                isAuthenticated,
                isLoading,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export default AuthProvider
