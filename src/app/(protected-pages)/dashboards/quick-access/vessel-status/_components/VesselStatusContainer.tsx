'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import FilterModal from './FilterModal'
import UsageSummaryTable from './UsageSummaryTable'
import UsageChart from './UsageChart'
import UsageStats from './UsageStats'
import Segment from '@/components/ui/Segment'
import { Button } from '@/components/ui/Button'
import { HiOutlineFilter } from 'react-icons/hi'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
import { useStarlinkUsage } from '@/hooks/api'
import { formatDateForAPI, parseAPIDate } from '../utils'
import type { FilterOptions } from '../types'

export default function VesselStatusContainer() {
    const { filters, updateFilter, setFilters } = useVesselStatusStore()
    const [isClient, setIsClient] = useState(false)
    const [viewMode, setViewMode] = useState<'table' | 'chart'>('table')
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
    
    const searchParams = useSearchParams()
    const router = useRouter()
    const pathname = usePathname()

    // Initialize filters from URL parameters on component mount
    useEffect(() => {
        if (!isClient) {
            const urlStartDate = searchParams.get('startDate')
            const urlEndDate = searchParams.get('endDate')
            const urlVessel = searchParams.get('vesselName')
            const urlPage = searchParams.get('page')
            const urlPageSize = searchParams.get('pageSize')

            // Check if we have URL parameters that should override store values
            if (urlStartDate && urlEndDate) {
                const startDate = parseAPIDate(urlStartDate)
                const endDate = parseAPIDate(urlEndDate)
                
                if (startDate && endDate) {
                    const updatedFilters: FilterOptions = {
                        ...filters,
                        dateRange: 'custom',
                        startDate,
                        endDate,
                        vessel: urlVessel || filters.vessel,
                        page: urlPage ? parseInt(urlPage) : (filters.page || 1),
                        pageSize: urlPageSize ? parseInt(urlPageSize) : (filters.pageSize || 10)
                    }
                    setFilters(updatedFilters)
                }
            }
            setIsClient(true)
        }
    }, [isClient, searchParams, filters, setFilters])

    // Update URL when filters change
    const updateURL = (newFilters: FilterOptions) => {
        const params = new URLSearchParams()
        
        // Always include pagination - ensure page is 1 for filter changes
        params.set('page', String(newFilters.page || 1))
        params.set('pageSize', String(newFilters.pageSize || 10))
        
        // Add date parameters
        if (newFilters.dateRange === 'custom' && newFilters.startDate && newFilters.endDate) {
            const startDate = formatDateForAPI(newFilters.startDate)
            const endDate = formatDateForAPI(newFilters.endDate)
            if (startDate && endDate) {
                params.set('startDate', startDate)
                params.set('endDate', endDate)
            }
        } else {
            // For predefined ranges, calculate and set the dates
            const today = new Date()
            let startDate: Date
            let endDate: Date

            switch (newFilters.dateRange) {
                case 'today':
                    startDate = new Date(today)
                    endDate = new Date(today)
                    break
                case 'last-7-days':
                    startDate = new Date(today)
                    startDate.setDate(today.getDate() - 6)
                    endDate = new Date(today)
                    break
                case 'this-month':
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1)
                    endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0)
                    break
                default:
                    startDate = new Date(today)
                    endDate = new Date(today)
            }

            const formattedStartDate = formatDateForAPI(startDate)
            const formattedEndDate = formatDateForAPI(endDate)
            
            if (formattedStartDate && formattedEndDate) {
                params.set('startDate', formattedStartDate)
                params.set('endDate', formattedEndDate)
            }
        }
        
        // Add vessel filter
        if (newFilters.vessel && newFilters.vessel !== 'all-vessels') {
            params.set('vesselName', newFilters.vessel)
        }
        
        // Add group filter if needed
        if (newFilters.group && newFilters.group !== 'all-groups') {
            params.set('group', newFilters.group)
        }
        
        // Update the URL without causing a page reload
        const newURL = `${pathname}?${params.toString()}`
        router.replace(newURL)
    }

    // Build API parameters from filters
    const buildApiParams = () => {
        const params: Record<string, string | number> = {
            page: filters.page || 1,
            pageSize: filters.pageSize || 10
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
        // Ensure page is reset to 1 when filters change
        const filtersWithResetPage = { ...newFilters, page: 1 }
        // Update URL to reflect new filters
        updateURL(filtersWithResetPage)
        console.log('Filters applied:', filtersWithResetPage)
    }

    const handlePaginationChange = (page: number, pageSize: number) => {
        // Update store immediately to maintain UI state
        updateFilter('page', page)
        if (pageSize !== filters.pageSize) {
            updateFilter('pageSize', pageSize)
        }
        
        // Update URL with new pagination
        const updatedFilters = {
            ...filters,
            page,
            pageSize: pageSize !== filters.pageSize ? pageSize : filters.pageSize
        }
        updateURL(updatedFilters)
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
                    <UsageChart/>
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