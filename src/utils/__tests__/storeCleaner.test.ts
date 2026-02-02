/**
 * Store Cleaner Tests
 * 
 * Simple test utilities to verify store cleanup functionality
 */

import { clearAllPersistedStores, clearNonAuthStores, getPersistedStoreKeys } from '@/utils/storeCleaner'

/**
 * Test helper to populate localStorage with mock store data
 */
export const populateTestStores = (): void => {
    const mockStores = {
        'auth-storage': JSON.stringify({
            state: { user: { id: '123', name: 'Test User' }, token: 'mock-token' },
            version: 0
        }),
        'vessel-status-storage': JSON.stringify({
            state: { filters: { dateRange: 'this-month' } },
            version: 0
        }),
        'pin-generator-storage': JSON.stringify({
            state: { showTable: true, currentPage: 2 },
            version: 0
        }),
        'vessel-overview-storage': JSON.stringify({
            state: { selectedVessel: 'vessel-123' },
            version: 0
        })
    }

    Object.entries(mockStores).forEach(([key, value]) => {
        localStorage.setItem(key, value)
    })

    console.log('✅ Test stores populated')
}

/**
 * Test the clearAllPersistedStores function
 */
export const testClearAllStores = (): boolean => {
    console.log('🧪 Testing clearAllPersistedStores...')
    
    // Populate test data
    populateTestStores()
    
    // Verify data exists
    const storeKeys = getPersistedStoreKeys()
    const beforeCount = storeKeys.filter(key => localStorage.getItem(key) !== null).length
    console.log(`📊 Stores before cleanup: ${beforeCount}`)
    
    // Clear all stores
    clearAllPersistedStores()
    
    // Verify data is cleared
    const afterCount = storeKeys.filter(key => localStorage.getItem(key) !== null).length
    console.log(`📊 Stores after cleanup: ${afterCount}`)
    
    const success = afterCount === 0
    console.log(success ? '✅ clearAllPersistedStores test passed' : '❌ clearAllPersistedStores test failed')
    
    return success
}

/**
 * Test the clearNonAuthStores function
 */
export const testClearNonAuthStores = (): boolean => {
    console.log('🧪 Testing clearNonAuthStores...')
    
    // Populate test data
    populateTestStores()
    
    // Clear non-auth stores
    clearNonAuthStores()
    
    // Verify auth store remains, others are cleared
    const authExists = localStorage.getItem('auth-storage') !== null
    const vesselStatusExists = localStorage.getItem('vessel-status-storage') !== null
    const pinGeneratorExists = localStorage.getItem('pin-generator-storage') !== null
    
    const success = authExists && !vesselStatusExists && !pinGeneratorExists
    console.log(`📊 Auth exists: ${authExists}, Others cleared: ${!vesselStatusExists && !pinGeneratorExists}`)
    console.log(success ? '✅ clearNonAuthStores test passed' : '❌ clearNonAuthStores test failed')
    
    return success
}

/**
 * Run all tests
 */
export const runStoreCleanerTests = (): void => {
    console.log('🚀 Running Store Cleaner Tests...')
    console.log('=====================================')
    
    const test1 = testClearAllStores()
    const test2 = testClearNonAuthStores()
    
    console.log('=====================================')
    console.log(`🏁 Tests completed: ${test1 && test2 ? 'ALL PASSED' : 'SOME FAILED'}`)
    
    // Clean up after tests
    clearAllPersistedStores()
    console.log('🧹 Test cleanup completed')
}

// Development helper - only run in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    // Expose to window for manual testing
    const globalWindow = window as typeof window & {
        storeTests?: {
            runTests: () => void
            populateTestStores: () => void
            testClearAllStores: () => boolean
            testClearNonAuthStores: () => boolean
            clearAllPersistedStores: () => void
            clearNonAuthStores: () => void
        }
    }
    
    globalWindow.storeTests = {
        runTests: runStoreCleanerTests,
        populateTestStores,
        testClearAllStores,
        testClearNonAuthStores,
        clearAllPersistedStores,
        clearNonAuthStores
    }
}