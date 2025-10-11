/**
 * Store Cleaner Utility
 * 
 * This utility provides functions to clear Zustand persisted stores
 * in a controlled manner during authentication flows.
 */

// List of all persisted store keys in your application
const PERSISTED_STORE_KEYS = [
    'auth-storage',
    'vessel-status-storage', 
    'pin-generator-storage',
    'vessel-overview-storage',
    'group-overview-storage',
    // Add more store keys here as your app grows
] as const

/**
 * Clear all persisted Zustand stores
 * This removes the data from localStorage for all persisted stores
 */
export const clearAllPersistedStores = (): void => {
    if (typeof window === 'undefined') {
        return // Skip if running on server
    }

    PERSISTED_STORE_KEYS.forEach(key => {
        try {
            localStorage.removeItem(key)
        } catch (error) {
            console.warn(`Failed to clear store: ${key}`, error)
        }
    })
}

/**
 * Clear specific persisted stores
 * Useful when you want to clear only certain stores
 */
export const clearSpecificStores = (storeKeys: string[]): void => {
    if (typeof window === 'undefined') {
        return
    }

    storeKeys.forEach(key => {
        try {
            localStorage.removeItem(key)
        } catch (error) {
            console.warn(`Failed to clear store: ${key}`, error)
        }
    })
}

/**
 * Clear all stores except auth
 * Useful when you want to keep auth data but clear everything else
 */
export const clearNonAuthStores = (): void => {
    const nonAuthStores = PERSISTED_STORE_KEYS.filter(key => key !== 'auth-storage')
    clearSpecificStores(nonAuthStores)
}

/**
 * Clear only auth-related stores
 * This clears auth and any other authentication-related stores
 */
export const clearAuthRelatedStores = (): void => {
    clearSpecificStores(['auth-storage'])
}

/**
 * Get list of all persisted store keys
 * Useful for debugging or introspection
 */
export const getPersistedStoreKeys = (): readonly string[] => {
    return PERSISTED_STORE_KEYS
}