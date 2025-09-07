'use client'

import { useState, useMemo } from 'react'
import { Table } from '@/components/ui/Table'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import Pagination from '@/components/ui/Pagination'
import Select from '@/components/ui/Select'
import Input from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { HiOutlineSearch, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import type { Vessel } from '../types'
import { formatDate, formatUsage, getStatusColor, getStatusLabel } from '../utils'

interface VesselTableProps {
    vessels: Vessel[]
    loading?: boolean
    onPaginationChange?: (page: number, pageSize: number) => void
    onEdit?: (vessel: Vessel) => void
    onDelete?: (vessel: Vessel) => void
    totalItems?: number
    currentPage?: number
    pageSize?: number
    searchQuery?: string
    onSearchChange?: (query: string) => void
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

export default function VesselTable({
    vessels,
    loading = false,
    onPaginationChange,
    onEdit,
    onDelete,
    totalItems = 0,
    currentPage: externalCurrentPage = 1,
    pageSize: externalPageSize = 10,
    searchQuery = '',
    onSearchChange
}: VesselTableProps) {
    const [internalCurrentPage, setInternalCurrentPage] = useState(1)
    const [internalPageSize, setInternalPageSize] = useState(10)
    const [internalSearchQuery, setInternalSearchQuery] = useState('')

    // Use external values if provided, otherwise use internal state
    const currentPage = totalItems > 0 ? externalCurrentPage : internalCurrentPage
    const pageSize = totalItems > 0 ? externalPageSize : internalPageSize
    const currentSearchQuery = onSearchChange ? searchQuery : internalSearchQuery

    // Filter vessels based on search query
    const filteredVessels = useMemo(() => {
        if (!currentSearchQuery) return vessels
        
        const query = currentSearchQuery.toLowerCase()
        return vessels.filter(vessel => 
            vessel.vesselName.toLowerCase().includes(query) ||
            vessel.kitpNumber.toLowerCase().includes(query) ||
            vessel.group.toLowerCase().includes(query) ||
            vessel.subscriptionPlan.toLowerCase().includes(query)
        )
    }, [vessels, currentSearchQuery])

    // Calculate pagination for local data if no external pagination is provided
    const paginatedVessels = useMemo(() => {
        if (totalItems > 0) {
            // External pagination - use filtered vessels as is
            return filteredVessels
        } else {
            // Local pagination
            const startIndex = (currentPage - 1) * pageSize
            const endIndex = startIndex + pageSize
            return filteredVessels.slice(startIndex, endIndex)
        }
    }, [filteredVessels, currentPage, pageSize, totalItems])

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
        const value = e.target.value
        if (onSearchChange) {
            onSearchChange(value)
        } else {
            setInternalSearchQuery(value)
            setInternalCurrentPage(1) // Reset to first page when searching
        }
    }

    const totalCount = totalItems > 0 ? totalItems : filteredVessels.length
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
                {/* Header with Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Vessel Management
                        </h2>
                        <h3 className="text-base font-medium text-gray-700 dark:text-gray-300">
                            Manage your fleet vessels and subscription details
                        </h3>
                    </div>
                    <div className="w-full sm:w-auto sm:min-w-[300px]">
                        <Input
                            size="sm"
                            placeholder="Search by vessel name, KITP number, group..."
                            prefix={<HiOutlineSearch className="text-lg" />}
                            value={currentSearchQuery}
                            onChange={handleSearchChange}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-hidden">
                    <Table hoverable overflow>
                        <thead>
                            <tr className="bg-primary text-white">
                                <th className="px-4 py-3 text-left font-semibold">Vessel Name</th>
                                <th className="px-4 py-3 text-left font-semibold">KITP Number</th>
                                <th className="px-4 py-3 text-left font-semibold">Subscription Plan</th>
                                <th className="px-4 py-3 text-left font-semibold">Group</th>
                                <th className="px-4 py-3 text-left font-semibold">Status</th>
                                <th className="px-4 py-3 text-left font-semibold">Location</th>
                                <th className="px-4 py-3 text-right font-semibold">Total Usage</th>
                                <th className="px-4 py-3 text-left font-semibold">Last Activity</th>
                                <th className="px-4 py-3 text-center font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedVessels.map((vessel, index) => (
                                <tr 
                                    key={vessel.id}
                                    className={`
                                        border-b border-gray-200 dark:border-gray-700
                                        ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}
                                        hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                                    `}
                                >
                                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100 font-medium">
                                        {vessel.vesselName}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 font-mono text-sm">
                                        {vessel.kitpNumber}
                                    </td>
                                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100">
                                        {vessel.subscriptionPlan}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                                        {vessel.group}
                                    </td>
                                    <td className="px-4 py-3">
                                        <Badge className={getStatusColor(vessel.status)}>
                                            {getStatusLabel(vessel.status)}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300">
                                        {vessel.location || 'N/A'}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-medium">
                                        {vessel.totalUsage ? formatUsage(vessel.totalUsage) : 'N/A'}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 text-sm">
                                        {vessel.lastActivity ? formatDate(vessel.lastActivity) : 'N/A'}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <div className="flex items-center justify-center gap-2">
                                            <Button
                                                size="xs"
                                                variant="default"
                                                color="blue"
                                                icon={<HiOutlinePencil />}
                                                onClick={() => onEdit?.(vessel)}
                                                title="Edit vessel"
                                            />
                                            <Button
                                                size="xs"
                                                variant="default"
                                                color="red"
                                                icon={<HiOutlineTrash />}
                                                onClick={() => onDelete?.(vessel)}
                                                title="Delete vessel"
                                            />
                                        </div>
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

                {/* Empty State */}
                {paginatedVessels.length === 0 && !loading && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        {currentSearchQuery ? 
                            `No vessels found matching "${currentSearchQuery}"` : 
                            'No vessels available'
                        }
                    </div>
                )}
            </div>
        </Card>
    )
}
