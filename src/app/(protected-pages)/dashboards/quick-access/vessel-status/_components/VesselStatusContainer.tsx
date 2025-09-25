'use client'

import { useState, useEffect } from 'react'

import FilterModal from './FilterModal'
import UsageSummaryTable from './UsageSummaryTable'
import UsageChart from './UsageChart'
import SharedSearch from './SharedSearch'
// import UsageStats from './UsageStats'
import Segment from '@/components/ui/Segment'
import { Button } from '@/components/ui/Button'
import { HiOutlineFilter } from 'react-icons/hi'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
import { useStarlinkKitData } from '@/hooks/api'
import { formatDateForAPI } from '../utils'
import type { FilterOptions } from '../types'
import { useComponentPermission } from '@/hooks/usePermissions'

export default function VesselStatusContainer() {
    const { filters, updateFilter } = useVesselStatusStore()
    const [isClient, setIsClient] = useState(false)
    const [viewMode, setViewMode] = useState<'table' | 'chart'>('table')
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)

    // Always call permission hooks first and in the same order
    const { hasPermission: canViewTable, isLoading: tablePermissionLoading } = useComponentPermission('comp_dashboard_quick_access_vessel_status_table')
    const { hasPermission: canViewChart, isLoading: chartPermissionLoading } = useComponentPermission('comp_dashboard_quick_access_vessel_status_chart')

    // Initialize client state
    useEffect(() => {
        setIsClient(true)
    }, [])

    // Handle view mode changes based on permissions - always call this effect
    useEffect(() => {
        // Only change view mode if permissions are loaded (not loading)
        if (!tablePermissionLoading && !chartPermissionLoading) {
            // If user doesn't have permission for current view, switch to available view
            if (viewMode === 'table' && !canViewTable && canViewChart) {
                setViewMode('chart')
            } else if (viewMode === 'chart' && !canViewChart && canViewTable) {
                setViewMode('table')
            }
            // If starting with table view but only have chart permission, switch to chart
            else if (viewMode === 'table' && !canViewTable && canViewChart) {
                setViewMode('chart')
            }
        }
    }, [canViewTable, canViewChart, viewMode, tablePermissionLoading, chartPermissionLoading])



    // Build API parameters from filters
    const buildApiParams = () => {
        const params: Record<string, string | number> = {
            currentPage: filters.page || 1,
            pageSize: filters.pageSize || 10
        }

        // Handle search - API accepts vesselName parameter
        if (filters.search && filters.search.trim()) {
            const searchTerm = filters.search.trim()
            // Only search by vessel name
            params.vesselName = searchTerm
        }

        // Handle date range
        if (filters.dateRange === 'custom' && filters.startDate && filters.endDate) {
            const startDate = formatDateForAPI(filters.startDate)
            const endDate = formatDateForAPI(filters.endDate)
            
            if (startDate && endDate) {
                params.startDate = startDate
                params.endDate = endDate
            }
        } else {
            // For all predefined ranges, calculate dates and send explicit start/end dates
            const today = new Date()
            let startDate: Date
            let endDate: Date

            switch (filters.dateRange) {
                case 'today':
                    // Today: same date for start and end
                    startDate = new Date(today)
                    endDate = new Date(today)
                    break
                case 'last-7-days':
                    // Last 7 days: 7 days ago to today
                    startDate = new Date(today)
                    startDate.setDate(today.getDate() - 6) // Include today as the 7th day
                    endDate = new Date(today)
                    break
                case 'last-10-days':
                    // Last 10 days: 10 days ago to today
                    startDate = new Date(today)
                    startDate.setDate(today.getDate() - 9) // Include today as the 10th day
                    endDate = new Date(today)
                    break
                case 'this-month':
                    // This month: 1st day of current month to last day of current month
                    // new Date(year, month + 1, 0) automatically gets the last day of the current month
                    // This works for months with 28, 29, 30, or 31 days
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1)
                    endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0) // Last day of current month
                    break
                default:
                    // Default to today if no valid range
                    startDate = new Date(today)
                    endDate = new Date(today)
            }

            const formattedStartDate = formatDateForAPI(startDate)
            const formattedEndDate = formatDateForAPI(endDate)
            
            if (formattedStartDate && formattedEndDate) {
                params.startDate = formattedStartDate
                params.endDate = formattedEndDate
            }
        }

        // Handle vessel filter - only add if it's a real vessel name (not placeholder values)
        // Don't add vessel filter if search is active to avoid conflicts
        if (!filters.search && filters.vessel && 
            filters.vessel !== 'all-vessels' && 
            filters.vessel !== 'no-vessels') {
            params.vesselName = filters.vessel
        }

        // Handle group filter - only add if it's a real group name (not placeholder values)
        if (filters.group && 
            filters.group !== 'all-groups' && 
            filters.group !== 'All Groups') {
            params.groupName = filters.group
        }

        return params
    }

    const apiParams = buildApiParams()
    const { data: kitDataResponse, isLoading, error } = useStarlinkKitData(apiParams)

    const handleFiltersChange = async (newFilters: FilterOptions) => {
        // Ensure page is reset to 1 when filters change
        const filtersWithResetPage = { ...newFilters, page: 1 }
        console.log('Filters applied:', filtersWithResetPage)
    }

    const handlePaginationChange = (page: number, pageSize: number) => {
        // Update store immediately to maintain UI state
        updateFilter('page', page)
        if (pageSize !== filters.pageSize) {
            updateFilter('pageSize', pageSize)
        }
    }

    // Show loading state until client-side hydration is complete OR permissions are loading
    if (!isClient || tablePermissionLoading || chartPermissionLoading) {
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

    // Check if user has any permissions to view this page
    if (!canViewTable && !canViewChart) {
        return (
            <div className="text-center py-8">
                <div className="text-gray-600 dark:text-gray-400 mb-2">
                    Access Denied
                </div>
                <p className="text-gray-500 dark:text-gray-500">
                    You don&apos;t have permission to view vessel status data.
                </p>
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

    const usageData = kitDataResponse?.data || []
    const totalItems = kitDataResponse?.pagination?.total || 0
    // Use the current page from store to maintain UI state during loading
    const currentPage = filters.page || 1
    const pageSize = filters.pageSize || 10

    return (
        <div className="space-y-6">
            {/* Usage Statistics */}
            {/* <UsageStats data={usageData} /> */}
            
            {/* View Toggle and Filter Controls */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Usage Data Visualization
                    </h2>
                    <div className="flex items-center gap-3">
                        <SharedSearch loading={isLoading} />
                        <Button
                            variant="default"
                            size="sm"
                            icon={<HiOutlineFilter />}
                            onClick={() => setIsFilterModalOpen(true)}
                        >
                            Filters
                        </Button>
                        {/* Only show view toggle if user has permission for both views */}
                        {canViewTable && canViewChart && (
                            <Segment
                                value={viewMode}
                                size="sm"
                                onChange={(val) => setViewMode(val as 'table' | 'chart')}
                            >
                                <Segment.Item value="table">Table View</Segment.Item>
                                <Segment.Item value="chart">Chart View</Segment.Item>
                            </Segment>
                        )}
                    </div>
                </div>

                {/* Conditional Content Rendering based on permissions */}
                {(() => {
                    // Show the current view mode if user has permission
                    if (viewMode === 'table' && canViewTable) {
                        return (
                            <UsageSummaryTable 
                                data={usageData}
                                loading={isLoading}
                                onPaginationChange={handlePaginationChange}
                                totalItems={totalItems}
                                currentPage={currentPage}
                                pageSize={pageSize}
                                appliedFilters={filters}
                            />
                        )
                    }
                    
                    if (viewMode === 'chart' && canViewChart) {
                        return (
                            <UsageChart
                                data={usageData}
                                loading={isLoading}
                                totalItems={totalItems}
                                currentPage={currentPage}
                                pageSize={pageSize}
                            />
                        )
                    }
                    
                    // Fallback: show whatever view the user has permission for
                    if (canViewTable) {
                        return (
                            <UsageSummaryTable 
                                data={usageData}
                                loading={isLoading}
                                onPaginationChange={handlePaginationChange}
                                totalItems={totalItems}
                                currentPage={currentPage}
                                pageSize={pageSize}
                                appliedFilters={filters}
                            />
                        )
                    }
                    
                    if (canViewChart) {
                        return (
                            <UsageChart
                                data={usageData}
                                loading={isLoading}
                                totalItems={totalItems}
                                currentPage={currentPage}
                                pageSize={pageSize}
                            />
                        )
                    }
                    
                    // No permissions at all
                    return (
                        <div className="text-center py-8">
                            <div className="text-gray-600 dark:text-gray-400 mb-2">
                                View Not Available
                            </div>
                            <p className="text-gray-500 dark:text-gray-500">
                                You don&apos;t have permission to view this data format.
                            </p>
                        </div>
                    )
                })()}
            </div>

            {/* Filter Modal - Only render after client hydration */}
            {isClient && (
                <FilterModal
                    isOpen={isFilterModalOpen}
                    onClose={() => setIsFilterModalOpen(false)}
                    onFiltersChange={handleFiltersChange}
                    initialFilters={filters}
                />
            )}
        </div>
    )
}