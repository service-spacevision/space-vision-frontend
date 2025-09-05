'use client'

import { useState, useEffect } from 'react'
import FilterModal from './FilterModal'
import UsageSummaryTable from './UsageSummaryTable'
import UsageChart from './UsageChart'
import UsageStats from './UsageStats'
import Segment from '@/components/ui/Segment'
import { Button } from '@/components/ui/Button'
import { HiOutlineFilter } from 'react-icons/hi'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
import { useStarlinkUsage } from '@/hooks/api'
import type { FilterOptions } from '../types'

export default function VesselStatusContainer() {
    const { filters, updateFilter } = useVesselStatusStore()
    const [isClient, setIsClient] = useState(false)
    const [viewMode, setViewMode] = useState<'table' | 'chart'>('table')
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)

    // Build API parameters from filters
    const buildApiParams = () => {
        const params: Record<string, string | number> = {
            page: filters.page || 1,
            pageSize: filters.pageSize || 10
        }

        // Helper function to format dates
        const formatDate = (date: Date | string | null): string | null => {
            if (!date) return null
            try {
                const dateObj = date instanceof Date ? date : new Date(date)
                if (isNaN(dateObj.getTime())) return null
                
                const year = dateObj.getFullYear()
                const month = String(dateObj.getMonth() + 1).padStart(2, '0')
                const day = String(dateObj.getDate()).padStart(2, '0')
                
                return `${year}-${month}-${day}`
            } catch {
                return null
            }
        }

        // Handle date range
        if (filters.dateRange === 'custom' && filters.startDate && filters.endDate) {
            const startDate = formatDate(filters.startDate)
            const endDate = formatDate(filters.endDate)
            
            if (startDate && endDate) {
                params.startDate = startDate
                params.endDate = endDate
            }
        } else if (filters.dateRange !== 'today') {
            params.dateRange = filters.dateRange
        }

        // Handle vessel filter
        if (filters.vessel && filters.vessel !== 'all-vessels') {
            params.vesselName = filters.vessel
        }

        // Handle group filter
        if (filters.group && filters.group !== 'all-groups') {
            params.group = filters.group
        }

        return params
    }

    const apiParams = buildApiParams()
    const { data: apiResponse, isLoading, error } = useStarlinkUsage(apiParams)

    // Initialize client-side state
    useEffect(() => {
        setIsClient(true)
    }, [])

    const handleFiltersChange = async (newFilters: FilterOptions) => {
        // This will trigger a re-fetch via the API params change
        console.log('Filters applied:', newFilters)
    }

    const handlePaginationChange = (page: number, pageSize: number) => {
        // Update store immediately to maintain UI state
        updateFilter('page', page)
        if (pageSize !== filters.pageSize) {
            updateFilter('pageSize', pageSize)
        }
    }

    // Show loading state until client-side hydration is complete
    if (!isClient) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="p-4 border rounded-lg animate-pulse">
                            <div className="h-4 bg-gray-200 rounded mb-2"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                        </div>
                    ))}
                </div>
                <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
            </div>
        )
    }

    // Handle error state
    if (error) {
        return (
            <div className="text-center py-8">
                <div className="text-red-600 dark:text-red-400 mb-2">
                    Error loading usage data
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                    Please try again or contact support if the problem persists.
                </p>
            </div>
        )
    }

    const usageData = apiResponse?.data || []
    const totalItems = apiResponse?.pagination?.total || 0
    // Use the current page from store to maintain UI state during loading
    const currentPage = filters.page || 1
    const pageSize = filters.pageSize || 10

    return (
        <div className="space-y-6">
            {/* Usage Statistics */}
            <UsageStats data={usageData} />
            
            {/* View Toggle and Filter Controls */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Usage Data Visualization
                    </h2>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="default"
                            size="sm"
                            icon={<HiOutlineFilter />}
                            onClick={() => setIsFilterModalOpen(true)}
                        >
                            Filters
                        </Button>
                        <Segment
                            value={viewMode}
                            size="sm"
                            onChange={(val) => setViewMode(val as 'table' | 'chart')}
                        >
                            <Segment.Item value="table">Table View</Segment.Item>
                            <Segment.Item value="chart">Chart View</Segment.Item>
                        </Segment>
                    </div>
                </div>

                {/* Conditional Content Rendering */}
                {viewMode === 'table' ? (
                    <UsageSummaryTable 
                        data={usageData}
                        loading={isLoading}
                        onPaginationChange={handlePaginationChange}
                        totalItems={totalItems}
                        currentPage={currentPage}
                        pageSize={pageSize}
                    />
                ) : (
                    <UsageChart 
                        // data={usageData}
                        // loading={isLoading}
                    />
                )}
            </div>

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                onFiltersChange={handleFiltersChange}
                initialFilters={filters}
            />
        </div>
    )
}