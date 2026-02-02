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
    mfaPending: boolean
    pendingAuthData: { user: User; token: Token; callbackUrl?: string } | null
    
    // Actions
    setUser: (user: User | null) => void
    setToken: (token: Token | null) => void
    setAuth: (user: User, token: Token) => void
    clearAuth: () => void
    clearAllStores: () => void
    setLoading: (loading: boolean) => void
    setPermissionsLoading: (loading: boolean) => void
    updateUserPermissions: (permissions: User['permissions']) => void
    setMfaPending: (pending: boolean, authData?: { user: User; token: Token; callbackUrl?: string }) => void
    completeMfaAuth: () => void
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
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            permissionsLoading: false,
            mfaPending: false,
            pendingAuthData: null,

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
                    isAuthenticated: true,
                    mfaPending: false,
                    pendingAuthData: null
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
                    permissionsLoading: false,
                    mfaPending: false,
                    pendingAuthData: null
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

            setMfaPending: (pending, authData) => set({ 
                mfaPending: pending,
                pendingAuthData: authData || null
            }),

            completeMfaAuth: () => {
                const { pendingAuthData } = get()
                if (pendingAuthData) {
                    set({
                        user: pendingAuthData.user,
                        token: pendingAuthData.token,
                        isAuthenticated: true,
                        mfaPending: false,
                        pendingAuthData: null
                    })
                    if (pendingAuthData.token.accessToken) {
                        setAuthCookie(pendingAuthData.token.accessToken)
                    }
                }
            },
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                mfaPending: state.mfaPending,
                pendingAuthData: state.pendingAuthData,
            }),
        }
    )
)
