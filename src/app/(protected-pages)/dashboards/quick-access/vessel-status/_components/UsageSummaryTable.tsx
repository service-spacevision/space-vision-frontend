'use client'

import { useState, useMemo } from 'react'
import { Table } from '@/components/ui/Table'
import { Card } from '@/components/ui/Card'
import Pagination from '@/components/ui/Pagination'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import { HiOutlineSearch } from 'react-icons/hi'
import type { StarlinkUsageItem } from '../types'

interface UsageSummaryTableProps {
    data: StarlinkUsageItem[]
    loading?: boolean
    onPaginationChange?: (page: number, pageSize: number) => void
    totalItems?: number
    currentPage?: number
    pageSize?: number
}

type PageSizeOption = {
    value: number
    label: string
}

const pageSizeOptions: PageSizeOption[] = [
    { value: 10, label: '10 / page' },
    { value: 20, label: '20 / page' },
    { value: 30, label: '30 / page' },
    { value: 50, label: '50 / page' },
    { value: 100, label: '100 / page' },
]

export default function UsageSummaryTable({ 
    data, 
    loading = false, 
    onPaginationChange,
    totalItems = 0,
    currentPage: externalCurrentPage = 1,
    pageSize: externalPageSize = 10
}: UsageSummaryTableProps) {
    const [internalCurrentPage, setInternalCurrentPage] = useState(1)
    const [internalPageSize, setInternalPageSize] = useState(10)
    const [searchQuery, setSearchQuery] = useState('')

    // Use external pagination values if provided, otherwise use internal state
    const currentPage = totalItems > 0 ? externalCurrentPage : internalCurrentPage
    const pageSize = totalItems > 0 ? externalPageSize : internalPageSize

    // Helper function to format date from dateKey (YYYYMMDD)
    const formatDateKey = (dateKey: string) => {
        if (dateKey.length === 8) {
            const year = dateKey.substring(0, 4)
            const month = dateKey.substring(4, 6)
            const day = dateKey.substring(6, 8)
            return `${year}-${month}-${day}`
        }
        return dateKey
    }

    // Filter data based on search query
    const filteredData = useMemo(() => {
        if (!searchQuery) return data
        
        const query = searchQuery.toLowerCase()
        return data.filter(item => 
            (item.vesselName && item.vesselName.toLowerCase().includes(query)) ||
            item.kitNumber.toLowerCase().includes(query) ||
            item.chargebeeSubscriptionId.toLowerCase().includes(query)
        )
    }, [data, searchQuery])

    // Calculate pagination for local data if no external pagination is provided
    const paginatedData = useMemo(() => {
        if (totalItems > 0) {
            // External pagination - use filtered data as is
            return filteredData
        } else {
            // Local pagination
            const startIndex = (currentPage - 1) * pageSize
            const endIndex = startIndex + pageSize
            return filteredData.slice(startIndex, endIndex)
        }
    }, [filteredData, currentPage, pageSize, totalItems])

    const handlePageChange = (page: number) => {
        if (totalItems > 0) {
            // External pagination
            onPaginationChange?.(page, pageSize)
        } else {
            // Internal pagination
            setInternalCurrentPage(page)
        }
    }

    const handlePageSizeChange = (option: PageSizeOption | null) => {
        if (option) {
            if (totalItems > 0) {
                // External pagination
                onPaginationChange?.(1, option.value)
            } else {
                // Internal pagination
                setInternalPageSize(option.value)
                setInternalCurrentPage(1)
            }
        }
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
        if (totalItems === 0) {
            setInternalCurrentPage(1) // Reset to first page when searching (local pagination only)
        }
    }

    const totalCount = totalItems > 0 ? totalItems : filteredData.length
    const totalPages = Math.ceil(totalCount / pageSize)
    const showPagination = totalCount > 0
    if (loading) {
        return (
            <Card className="p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                    <div className="space-y-3">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="h-4 bg-gray-300 rounded"></div>
                        ))}
                    </div>
                </div>
            </Card>
        )
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Starlink Usage Data
                        </h2>
                        <h3 className="text-base font-medium text-gray-700 dark:text-gray-300">
                            Individual Kit Usage Details
                        </h3>
                    </div>
                    <div className="w-full sm:w-auto sm:min-w-[300px]">
                        <Input
                            size="sm"
                            placeholder="Search by vessel, kit number, or subscription ID..."
                            prefix={<HiOutlineSearch className="text-lg" />}
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>

                <div className="overflow-hidden">
                    <Table hoverable overflow>
                        <thead>
                            <tr className="bg-primary text-white">
                                <th className="px-4 py-3 text-left font-semibold">Date</th>
                                <th className="px-4 py-3 text-left font-semibold">Kit Number</th>
                                <th className="px-4 py-3 text-left font-semibold">Vessel Name</th>
                                <th className="px-4 py-3 text-right font-semibold">Priority (GB)</th>
                                <th className="px-4 py-3 text-right font-semibold">Standard (GB)</th>
                                <th className="px-4 py-3 text-right font-semibold">Total (GB)</th>
                                <th className="px-4 py-3 text-left font-semibold">Usage Limit</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedData.map((item, index) => (
                                <tr 
                                    key={`${item.id}-${item.kitNumber}`}
                                    className={`
                                        border-b border-gray-200 dark:border-gray-700
                                        ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}
                                        hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                                    `}
                                >
                                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100 font-medium">
                                        {formatDateKey(item.dateKey)}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 font-mono text-sm">
                                        {item.kitNumber}
                                    </td>
                                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                                        {item.vesselName || 'N/A'}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-medium">
                                        {item.mobilePriorityGb.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-medium">
                                        {item.standardGb.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-semibold">
                                        {(item.mobilePriorityGb + item.standardGb).toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                                        {item.usageLimitGB ? `${item.usageLimitGB} GB` : 'Unlimited'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>

                {/* Pagination Controls */}
                {showPagination && (
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-4">
                            {totalPages > 1 ? (
                                <Pagination
                                    pageSize={pageSize}
                                    currentPage={currentPage}
                                    total={totalCount}
                                    onChange={handlePageChange}
                                    displayTotal
                                />
                            ) : (
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing {totalCount} of {totalCount} items
                                </div>
                            )}
                            {loading && totalItems > 0 && (
                                <div className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
                                    <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                                    Loading...
                                </div>
                            )}
                        </div>
                        <div style={{ minWidth: 130 }}>
                            <Select<PageSizeOption>
                                size="sm"
                                isSearchable={false}
                                isDisabled={loading}
                                value={pageSizeOptions.filter(
                                    (option) => option.value === pageSize,
                                )}
                                options={pageSizeOptions}
                                onChange={handlePageSizeChange}
                            />
                        </div>
                    </div>
                )}

                {paginatedData.length === 0 && !loading && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        {searchQuery ? 
                            `No usage data found matching "${searchQuery}"` : 
                            'No usage data available'
                        }
                    </div>
                )}
            </div>
        </Card>
    )
}
