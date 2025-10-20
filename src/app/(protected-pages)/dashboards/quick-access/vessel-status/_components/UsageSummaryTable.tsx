'use client'

import { useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import DataTable from '@/components/shared/DataTable'
import Progress from '@/components/ui/Progress'
import classNames from '@/utils/classNames'
import { MdOutlineSatelliteAlt } from "react-icons/md";
import type { KitDataItem, FilterOptions } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'
import { FaShip } from 'react-icons/fa';

// Utility function to parse subscription plan to GB
const parseSubscriptionPlanToGB = (plan: string | null): number => {
    if (!plan) return 0;
    
    // Convert to lowercase and remove spaces for consistent parsing
    const normalizedPlan = plan.toLowerCase().replace(/\s+/g, '');
    
    // Extract the number and unit using regex
    const match = normalizedPlan.match(/^(\d+(?:\.\d+)?)(tb|gb|mb)$/);
    
    if (!match) return 0;
    
    const [, valueStr, unit] = match;
    const value = parseFloat(valueStr);
    
    // Convert to GB based on unit
    switch (unit) {
        case 'tb': return value * 1000; // 1 TB = 1000 GB
        case 'gb': return value;
        case 'mb': return value / 1000; // 1000 MB = 1 GB
        default: return value;
    }
};

interface UsageSummaryTableFilters {
    currentPage: number
    pageSize: number
}

interface UsageSummaryTableProps {
    data: KitDataItem[]
    loading?: boolean
    totalItems?: number
    filters?: UsageSummaryTableFilters
    appliedFilters?: FilterOptions  // Add FilterOptions to show applied filters
    onPaginationChange?: (page: number, pageSize: number) => void
    onSort?: () => void
    // Legacy props for backward compatibility
    currentPage?: number
    pageSize?: number
}

export default function UsageSummaryTable({
    data,
    loading = false,
    totalItems = 0,
    filters,
    appliedFilters,  // Add appliedFilters prop
    onPaginationChange,
    onSort,
    // Legacy props
    currentPage = 1,
    pageSize = 10
}: UsageSummaryTableProps) {
    // Create default filters if not provided (backward compatibility)
    const defaultFilters: UsageSummaryTableFilters = {
        currentPage: currentPage,
        pageSize: pageSize
    }

    const activeFilters = filters || defaultFilters

    // Helper function to format date range for display
    const formatDateRange = (filters: FilterOptions): string => {
        if (!filters) return 'All time'
        
        switch (filters.dateRange) {
            case 'today':
                return 'Today'
            case 'last-7-days':
                return 'Last 7 days'
            case 'this-month':
                return 'This month'
            case 'custom':
                if (filters.startDate && filters.endDate) {
                    const start = filters.startDate.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })
                    const end = filters.endDate.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })
                    return `${start} - ${end}`
                }
                return 'Custom range'
            default:
                return 'All time'
        }
    }

    // Helper function to format the filter description
    const getFilterDescription = (filters: FilterOptions): string => {
        if (!filters) return 'Showing all available data'
        
        const dateRange = formatDateRange(filters)
        const vessel = filters.vessel && 
                      filters.vessel !== 'all-vessels' && 
                      filters.vessel !== 'no-vessels' 
                      ? filters.vessel : 'all vessels'
        const group = filters.group && 
                     filters.group !== 'all-groups' && 
                     filters.group !== 'All Groups' 
                     ? filters.group : 'all groups'
        
        return `Showing data for ${dateRange} • ${group} • ${vessel}`
    }

    // Helper function to format date from dateKey (YYYYMMDD)
    // const formatDateKey = (dateKey: string) => {
    //     if (dateKey.length === 8) {
    //         const year = dateKey.substring(0, 4)
    //         const month = dateKey.substring(4, 6)
    //         const day = dateKey.substring(6, 8)
    //         return `${year}-${month}-${day}`
    //     }
    //     return dateKey
    // }
    const columns = useMemo<ColumnDef<KitDataItem>[]>(() => [
        {
            header: 'Kit Details',
            accessorKey: 'vesselkit_number',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="flex items-start space-x-3 w-[180px]">
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-primary-lightest dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                <FaShip className="w-5 h-5 text-primary dark:text-primary-mild" />
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                {item.vessel_name || 'N/A'}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                {item.vesselkit_number || 'N/A'}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Group Name',
            accessorKey: 'group_name',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {item.group_name || 'N/A'}
                    </div>
                )
            }
        },
        {
            header: 'Priority Data (GB)',
            accessorKey: 'totalPriorityGB',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="flex items-center justify-center space-x-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {Math.round(item.totalPriorityGB * 100) / 100}
                        </p>
                    </div>
                )
            }
        },
        {
            header: 'Standard Data (GB)',
            accessorKey: 'totalStandardGB',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="flex items-center justify-center space-x-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {Math.round(item.totalStandardGB * 100) / 100}
                        </p>
                    </div>
                )
            }
        },
        {
            header: 'Total Usage (GB)',
            accessorKey: 'combinedGB',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                const total = item.totalPriorityGB + item.totalStandardGB
                return (
                    <div className="flex items-center justify-center space-x-3">
                        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                            {Math.round(total * 100) / 100}
                        </p>
                    </div>
                )
            }
        },
        {
            header: 'Usage Progress (%)',
            accessorKey: 'currentMonthUsage',
            enableSorting: false,
            cell: ({ row }) => {
                const item = row.original
                
                // Prioritize subscription_plan over usageLimitGB
                let limitGB: number;
                let displayLimit: string;
                
                if (item.subscription_plan) {
                    // Use the subscription plan if available
                    limitGB = parseSubscriptionPlanToGB(item.subscription_plan);
                    displayLimit = item.subscription_plan;
                } else if (item.usageLimitGB) {
                    // Fall back to usageLimitGB if subscription_plan is not available
                    limitGB = item.usageLimitGB;
                    displayLimit = `${item.usageLimitGB} GB`;
                } else {
                    // No limit information available
                    limitGB = 0;
                    displayLimit = 'N/A';
                }
                
                const percentage = limitGB > 0 ? (item.currentMonthUsage / limitGB) * 100 : 0;
                const displayPercentage = Math.round(percentage * 100) / 100;
                
                return (
                    <div className="flex flex-col space-y-2 min-w-0">
                        <div className="flex justify-between items-center text-xs">
                            <span className="text-gray-600 dark:text-gray-400">
                                {Math.round(item.currentMonthUsage * 100) / 100} GB
                            </span>
                            <span className="text-gray-600 dark:text-gray-400">
                                {displayPercentage}%
                            </span>
                        </div>
                        <Progress
                            percent={Math.min(percentage, 100)}
                            size="sm"
                            customColorClass={classNames(
                                'bg-success',
                                percentage > 40 && 'bg-warning',
                                percentage > 75 && 'bg-amber-500',
                                percentage > 80 && 'bg-red-600',
                            )}
                        />
                        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                            Limit: {displayLimit}
                        </div>
                    </div>
                )
            }
        },
        
    ], [])

    const handlePaginationChange = (page: number) => {
        onPaginationChange?.(page, activeFilters.pageSize)
    }

    const handleSelectChange = (pageSize: number) => {
        onPaginationChange?.(1, pageSize)
    }

    const handleSort = () => {
        onSort?.()
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Starlink Usage Data ({totalItems})
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Individual kit usage details and data consumption
                        </p>
                    </div>
                </div>

                {/* Filter Information */}
                {appliedFilters && (
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <div className="flex items-center space-x-2">
                            <div className="flex-shrink-0">
                                <div className="w-5 h-5 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                                    <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                                </div>
                            </div>
                            <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                                {getFilterDescription(appliedFilters)}
                            </p>
                        </div>
                    </div>
                )}

                {/* DataTable */}
                <DataTable
                    columns={columns}
                    data={data}
                    loading={loading}
                    noData={data.length === 0 && !loading}
                    pagingData={{
                        total: totalItems,
                        pageIndex: activeFilters.currentPage,
                        pageSize: activeFilters.pageSize,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    customNoDataIcon={
                        <div className="text-center py-12">
                            <MdOutlineSatelliteAlt className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                No usage data found
                            </h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                No usage data available for the selected period.
                            </p>
                        </div>
                    }
                />
            </div>
        </Card>
    )
}
