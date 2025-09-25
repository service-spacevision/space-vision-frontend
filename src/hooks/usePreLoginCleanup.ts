/**
 * Pre-Login Cleanup Hook
 * 
 * This hook provides utilities to clean up stores and data before login.
 * Use this to ensure a clean state when users sign in.
 */

import { useCallback } from 'react'
import { useAuthStore } from '@/store/authStore'
import { clearAllPersistedStores, clearNonAuthStores } from '@/utils/storeCleaner'

interface UsePreLoginCleanupReturn {
    /** Clear all persisted stores including auth */
    clearAllStores: () => void
    /** Clear only non-auth stores (preserves auth data) */
    clearNonAuthStores: () => void
    /** Clear everything and reset auth state */
    performFullCleanup: () => void
    /** Clear stores before login (recommended for login flows) */
    clearBeforeLogin: () => void
}

/**
 * Hook for managing pre-login cleanup operations
 */
export const usePreLoginCleanup = (): UsePreLoginCleanupReturn => {
    const { clearAllStores } = useAuthStore()
    
    const clearAllStoresCallback = useCallback(() => {
        clearAllPersistedStores()
    }, [])
    
    const clearNonAuthStoresCallback = useCallback(() => {
        clearNonAuthStores()
    }, [])
    
    const performFullCleanup = useCallback(() => {
        clearAllStores()
    }, [clearAllStores])
    
    const clearBeforeLogin = useCallback(() => {
        // Clear all stores to ensure clean state
        // This is the safest approach for login
        clearAllPersistedStores()
    }, [])
    
    return {
        clearAllStores: clearAllStoresCallback,
        clearNonAuthStores: clearNonAuthStoresCallback,
        performFullCleanup,
        clearBeforeLogin,
    }
}

export default usePreLoginCleanup