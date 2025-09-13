'use client'

import { useMemo, useState, useEffect } from 'react'
import { debounce } from 'lodash'
import { Card } from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import DataTable from '@/components/shared/DataTable'
import { HiOutlineSearch } from 'react-icons/hi'
import { MdOutlineSatelliteAlt } from "react-icons/md";
import type { KitDataItem } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'

interface UsageSummaryTableFilters {
    search?: string
    currentPage: number
    pageSize: number
}

interface UsageSummaryTableProps {
    data: KitDataItem[]
    loading?: boolean
    totalItems?: number
    filters?: UsageSummaryTableFilters
    onPaginationChange?: (page: number, pageSize: number) => void
    onSearchChange?: (search: string) => void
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
    onPaginationChange,
    onSearchChange,
    onSort,
    // Legacy props
    currentPage = 1,
    pageSize = 10
}: UsageSummaryTableProps) {
    // Create default filters if not provided (backward compatibility)
    const defaultFilters: UsageSummaryTableFilters = {
        search: '',
        currentPage: currentPage,
        pageSize: pageSize
    }

    const activeFilters = filters || defaultFilters

    // Local state for search input to prevent API calls on every keystroke
    const [searchInput, setSearchInput] = useState(activeFilters.search || '')

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            onSearchChange?.(searchTerm)
        }, 500),
        [onSearchChange]
    )

    // Update local search input when activeFilters.search changes (e.g., from external reset)
    useEffect(() => {
        setSearchInput(activeFilters.search || '')
    }, [activeFilters.search])

    // Handle search input change
    const handleSearchInputChange = (value: string) => {
        setSearchInput(value)
        if (onSearchChange) {
            debouncedSearch(value)
        }
    }

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])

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
            header: 'Vessel',
            accessorKey: 'vessel_name',
            enableSorting: true,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {item.vessel_name || 'N/A'}
                    </div>
                )
            }
        },
        {
            header: 'Kit Details',
            accessorKey: 'vesselkit_number',
            enableSorting: true,
            cell: ({ row }) => {
                const item = row.original
                return (
                    <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                <MdOutlineSatelliteAlt className="w-5 h-5 text-blue-600 dark:text-blue-400" />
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
            header: 'Priority Data (GB)',
            accessorKey: 'totalPriorityGB',
            enableSorting: true,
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
            enableSorting: true,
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
            enableSorting: true,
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
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Input
                                type="text"
                                placeholder="Search by vessel, kit number..."
                                value={searchInput}
                                onChange={(e) => handleSearchInputChange(e.target.value)}
                                className="pl-10 w-64"
                                disabled={loading}
                            />
                            <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        </div>
                    </div>
                </div>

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
                                {activeFilters.search
                                    ? 'Try adjusting your search criteria.'
                                    : 'No usage data available for the selected period.'
                                }
                            </p>
                        </div>
                    }
                />
            </div>
        </Card>
    )
}
