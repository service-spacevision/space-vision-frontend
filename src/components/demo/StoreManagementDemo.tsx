/**
 * Store Management Demo Component
 * 
 * This component demonstrates the store cleanup functionality.
 * Use this in development to test the store management system.
 */

'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { usePreLoginCleanup } from '@/hooks/usePreLoginCleanup'
import { useAuthStore } from '@/store/authStore'
import { getPersistedStoreKeys } from '@/utils/storeCleaner'

const StoreManagementDemo = () => {
    const [storeStatus, setStoreStatus] = useState<Record<string, boolean>>({})
    const { clearBeforeLogin, clearNonAuthStores, performFullCleanup } = usePreLoginCleanup()
    const { clearAllStores } = useAuthStore()

    const checkStoreStatus = () => {
        const keys = getPersistedStoreKeys()
        const status: Record<string, boolean> = {}
        
        keys.forEach(key => {
            status[key] = localStorage.getItem(key) !== null
        })
        
        setStoreStatus(status)
    }

    const createMockData = () => {
        const mockStores = {
            'auth-storage': JSON.stringify({
                state: { 
                    user: { id: '123', name: 'Test User', email: 'test@example.com' }, 
                    token: { accessToken: 'mock-token' },
                    isAuthenticated: true
                },
                version: 0
            }),
            'vessel-status-storage': JSON.stringify({
                state: { 
                    filters: { 
                        dateRange: 'this-month',
                        vessel: 'vessel-123',
                        page: 1
                    }
                },
                version: 0
            }),
            'pin-generator-storage': JSON.stringify({
                state: { 
                    showTable: true, 
                    currentPage: 2,
                    pageSize: 20
                },
                version: 0
            }),
            'vessel-overview-storage': JSON.stringify({
                state: { 
                    selectedVessel: { id: 'vessel-123', name: 'Test Vessel' },
                    filters: { search: 'test' }
                },
                version: 0
            }),
            'group-overview-storage': JSON.stringify({
                state: { 
                    selectedGroup: { id: 'group-123', name: 'Test Group' }
                },
                version: 0
            })
        }

        Object.entries(mockStores).forEach(([key, value]) => {
            localStorage.setItem(key, value)
        })

        checkStoreStatus()
    }

    const handleClearBeforeLogin = () => {
        clearBeforeLogin()
        setTimeout(checkStoreStatus, 100) // Small delay to ensure cleanup completes
    }

    const handleClearNonAuth = () => {
        clearNonAuthStores()
        setTimeout(checkStoreStatus, 100)
    }

    const handleFullCleanup = () => {
        performFullCleanup()
        setTimeout(checkStoreStatus, 100)
    }

    const handleClearAllStores = () => {
        clearAllStores()
        setTimeout(checkStoreStatus, 100)
    }

    // Check initial status
    useEffect(() => {
        checkStoreStatus()
    }, [])

    return (
        <Card className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Store Management Demo</h2>
            
            <div className="space-y-6">
                {/* Store Status */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Current Store Status</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {Object.entries(storeStatus).map(([key, exists]) => (
                            <div 
                                key={key} 
                                className={`p-3 rounded border ${
                                    exists 
                                        ? 'bg-green-50 border-green-200 text-green-800' 
                                        : 'bg-gray-50 border-gray-200 text-gray-600'
                                }`}
                            >
                                <span className="font-mono text-sm">{key}</span>
                                <span className={`ml-2 px-2 py-1 rounded text-xs ${
                                    exists 
                                        ? 'bg-green-100 text-green-700' 
                                        : 'bg-gray-100 text-gray-500'
                                }`}>
                                    {exists ? '✓ Exists' : '✗ Empty'}
                                </span>
                            </div>
                        ))}
                    </div>
                    <Button 
                        onClick={checkStoreStatus} 
                        className="mt-3"
                        variant="plain"
                        size="sm"
                    >
                        Refresh Status
                    </Button>
                </div>

                {/* Test Data */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Test Data</h3>
                    <Button 
                        onClick={createMockData}
                        className="mr-3"
                    >
                        Create Mock Store Data
                    </Button>
                    <p className="text-sm text-gray-600 mt-2">
                        Creates sample data in all persisted stores for testing cleanup functions.
                    </p>
                </div>

                {/* Cleanup Actions */}
                <div>
                    <h3 className="text-lg font-semibold mb-3">Cleanup Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Button 
                                onClick={handleClearBeforeLogin}
                                className="w-full bg-red-600 hover:bg-red-700 text-white"
                            >
                                Clear Before Login
                            </Button>
                            <p className="text-xs text-gray-600">
                                Recommended for login flows. Clears all stores for clean state.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Button 
                                onClick={handleClearNonAuth}
                                className="w-full bg-red-600 hover:bg-red-700 text-white"
                            >
                                Clear Non-Auth Stores
                            </Button>
                            <p className="text-xs text-gray-600">
                                Preserves auth data, clears everything else.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Button 
                                onClick={handleFullCleanup}
                                className="w-full bg-red-600 hover:bg-red-700 text-white"
                            >
                                Full Cleanup (Hook)
                            </Button>
                            <p className="text-xs text-gray-600">
                                Complete reset using the cleanup hook.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Button 
                                onClick={handleClearAllStores}
                                className="w-full bg-red-600 hover:bg-red-700 text-white"
                            >
                                Clear All (Auth Store)
                            </Button>
                            <p className="text-xs text-gray-600">
                                Uses auth store&apos;s clearAllStores method.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Usage Info */}
                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Usage in Production</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Store cleanup happens automatically during sign-in/sign-out</li>
                        <li>• Use <code className="bg-blue-100 px-1 rounded">clearBeforeLogin()</code> for custom login flows</li>
                        <li>• The system ensures users get clean state on each login</li>
                        <li>• All cleanup operations are safe and handle errors gracefully</li>
                    </ul>
                </div>
            </div>
        </Card>
    )
}

export default StoreManagementDemo