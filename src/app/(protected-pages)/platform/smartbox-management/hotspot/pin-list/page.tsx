'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import PinTable from '../pin-generator/_components/PinTable'
import { transformPinDataArrayToStoredPins } from '../pin-generator/utils'
import { useAllPins } from '../pin-generator/_api/usePins'
import { usePinGeneratorStore } from '../pin-generator/_store/pinGeneratorStore'
import type { StoredPin, GetPinsParams } from '../pin-generator/types'
import Button from '@/components/ui/Button'

export default function Page() {
    const router = useRouter()
    
    const {
        visiblePasswords,
        currentPage,
        pageSize,
        filters,
        togglePasswordVisibility,
        setCurrentPage,
        setPageSize,
    } = usePinGeneratorStore()

    // Prepare API parameters - useMemo to prevent unnecessary re-renders
    const paginationParams: GetPinsParams = useMemo(() => ({
        page: currentPage,
        pageSize: pageSize,
        ...filters
    }), [currentPage, pageSize, filters])

    // API Hooks
    const { data: allPinsData, isLoading: loadingPins } = useAllPins(paginationParams)

    // Transform API data to UI format
    const transformedPins: StoredPin[] = allPinsData?.success && allPinsData.data
        ? transformPinDataArrayToStoredPins(allPinsData.data)
        : []

    // Get pagination info
    const paginationInfo = allPinsData?.pagination || {
        total: 0,
        page: currentPage,
        pageSize: pageSize
    }

    const handlePageChange = (page: number) => {
        if (page !== currentPage) {
            setCurrentPage(page)
        }
    }

    const handlePageSizeChange = (newPageSize: number) => {
        if (newPageSize !== pageSize) {
            // Batch the state updates to avoid multiple API calls
            setPageSize(newPageSize)
            if (currentPage !== 1) {
                setCurrentPage(1) // Reset to first page when changing page size
            }
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100 shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                        <span className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-2.5 rounded-lg shadow-md">
                            📊
                        </span>
                        PIN List
                    </h1>
                    <p className="text-gray-600 mt-2 ml-1">View and manage all generated PINs</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button 
                        variant="solid" 
                        onClick={() => router.push('/platform/smartbox-management/hotspot/pin-generator')}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Generate PIN</span>
                    </Button>
                </div>
            </div>

            {/* PIN Table */}
            <div>
                {loadingPins ? (
                    <div className="flex flex-col justify-center items-center py-16 bg-white rounded-xl border border-gray-200">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-200 border-t-green-600"></div>
                        <span className="mt-4 text-gray-600 font-medium">Loading PINs...</span>
                    </div>
                ) : (
                    <PinTable
                        pins={transformedPins}
                        paginationInfo={paginationInfo}
                        onTogglePasswordVisibility={togglePasswordVisibility}
                        visiblePasswords={visiblePasswords}
                        onPageChange={handlePageChange}
                        onPageSizeChange={handlePageSizeChange}
                    />
                )}
            </div>
        </div>
    )
}
