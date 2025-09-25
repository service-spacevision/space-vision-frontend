import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Token } from '@/@types/auth'
import { clearAllPersistedStores } from '@/utils/storeCleaner'

interface AuthState {
    user: User | null
    token: Token | null
    isAuthenticated: boolean
    isLoading: boolean
    permissionsLoading: boolean
    
    // Actions
    setUser: (user: User | null) => void
    setToken: (token: Token | null) => void
    setAuth: (user: User, token: Token) => void
    clearAuth: () => void
    clearAllStores: () => void
    setLoading: (loading: boolean) => void
    setPermissionsLoading: (loading: boolean) => void
    updateUserPermissions: (permissions: User['permissions']) => void
}

// Helper function to manage auth cookies
const setAuthCookie = (token: string) => {
    if (typeof document !== 'undefined') {
        document.cookie = `auth-token=${token}; path=/; max-age=86400; samesite=strict`
    }
}

const removeAuthCookie = () => {
    if (typeof document !== 'undefined') {
        document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    }
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            permissionsLoading: false,

            setUser: (user) => set({ 
                user,
                isAuthenticated: !!user 
            }),

            setToken: (token) => {
                set({ token })
                if (token?.accessToken) {
                    setAuthCookie(token.accessToken)
                } else {
                    removeAuthCookie()
                }
            },

            setAuth: (user, token) => {
                set({ 
                    user, 
                    token, 
                    isAuthenticated: true 
                })
                if (token.accessToken) {
                    setAuthCookie(token.accessToken)
                }
            },

            clearAuth: () => {
                set({ 
                    user: null, 
                    token: null, 
                    isAuthenticated: false,
                    permissionsLoading: false 
                })
                removeAuthCookie()
            },

            clearAllStores: () => {
                // Clear all persisted stores
                clearAllPersistedStores()
                // Also clear cookies
                removeAuthCookie()
            },

            setLoading: (isLoading) => set({ isLoading }),

            setPermissionsLoading: (permissionsLoading) => set({ permissionsLoading }),

            updateUserPermissions: (permissions) => set((state) => ({
                user: state.user ? { ...state.user, permissions } : null
            })),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
)
