'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Pagination } from '@/components/ui/Pagination'
import { Skeleton } from '@/components/ui/Skeleton'
import { Dropdown } from '@/components/ui/Dropdown'
import { 
    HiOutlinePencil, 
    HiOutlineTrash, 
    HiOutlineDotsVertical,
    HiOutlineUserGroup,
    HiOutlineLocationMarker,
    HiOutlineCalendar
} from 'react-icons/hi'
import { formatDataUsage, getStatusColor } from '../utils'
import type { VesselGroup, GroupFilterOptions } from '../types'

interface GroupsTableProps {
    groups: VesselGroup[]
    loading?: boolean
    totalItems: number
    filters: GroupFilterOptions
    onPaginationChange: (page: number, pageSize: number) => void
    onEdit: (group: VesselGroup) => void
    onDelete: (group: VesselGroup) => void
}

const TableSkeleton = () => (
    <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex items-center space-x-4 p-4">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
            </div>
        ))}
    </div>
)

export default function GroupsTable({
    groups,
    loading = false,
    totalItems,
    filters,
    onPaginationChange,
    onEdit,
    onDelete
}: GroupsTableProps) {
    const [currentPage, setCurrentPage] = useState(filters.page)

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
        onPaginationChange(page, filters.pageSize)
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const getStatusBadge = (status: string | undefined) => {
        // Provide a default status if undefined
        const safeStatus = status || 'active'
        const color = getStatusColor(safeStatus)
        return (
            <Badge 
                className={`
                    ${color === 'emerald' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400' : ''}
                    ${color === 'red' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' : ''}
                    ${color === 'slate' ? 'bg-slate-100 text-slate-800 dark:bg-slate-900/20 dark:text-slate-400' : ''}
                `}
            >
                {safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1)}
            </Badge>
        )
    }

    const ActionDropdown = ({ group }: { group: VesselGroup }) => (
        <Dropdown
            trigger="click"
            placement="bottom-end"
            title={
                <Button
                    variant="plain"
                    size="xs"
                    icon={<HiOutlineDotsVertical />}
                />
            }
        >
            <Dropdown.Item onClick={() => onEdit(group)}>
                <HiOutlinePencil className="mr-2" />
                Edit Group
            </Dropdown.Item>
            <Dropdown.Item 
                onClick={() => onDelete(group)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiOutlineTrash className="mr-2" />
                Delete Group
            </Dropdown.Item>
        </Dropdown>
    )

    if (loading) {
        return (
            <Card className="p-6">
                <TableSkeleton />
            </Card>
        )
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Vessel Groups
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manage and organize your vessel groups
                        </p>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                        Showing {groups.length} of {totalItems} groups
                    </div>
                </div>

                {/* Table */}
                {groups.length > 0 ? (
                    <div className="overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-800/50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Group Details
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Vessels
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Data Usage
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Last Activity
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                                    {groups.map((group) => (
                                        <tr key={group.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                            {/* Group Details */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0">
                                                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                                            <HiOutlineUserGroup className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                                            {group.name || group.groupName || 'Untitled Group'}
                                                        </div>
                                                        {group.description && (
                                                            <div className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                                                {group.description}
                                                            </div>
                                                        )}
                                                        <div className="flex items-center text-xs text-gray-400 dark:text-gray-500 mt-1 space-x-4">
                                                            {group.manager && (
                                                                <span>Manager: {group.manager}</span>
                                                            )}
                                                            {group.location && (
                                                                <span className="flex items-center">
                                                                    <HiOutlineLocationMarker className="w-3 h-3 mr-1" />
                                                                    {group.location}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Vessels */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-gray-100">
                                                    <div className="font-medium">{group.vesselCount || 0} vessels</div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                                                        <div>Active: {group.activeVessels || 0}</div>
                                                        <div>Inactive: {group.inactiveVessels || 0}</div>
                                                        {(group.maintenanceVessels || 0) > 0 && (
                                                            <div>Maintenance: {group.maintenanceVessels || 0}</div>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Status */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                {getStatusBadge(group.status)}
                                            </td>

                                            {/* Data Usage */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-gray-100">
                                                    {formatDataUsage(group.totalDataUsage || 0)}
                                                </div>
                                            </td>

                                            {/* Last Activity */}
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-gray-100">
                                                    {group.lastActivity ? (
                                                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                                            <HiOutlineCalendar className="w-4 h-4 mr-1" />
                                                            {formatDate(group.lastActivity)}
                                                        </div>
                                                    ) : (
                                                        <span className="text-gray-400 dark:text-gray-500">No activity</span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <ActionDropdown group={group} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {totalItems > filters.pageSize && (
                            <div className="mt-6 flex items-center justify-between">
                                <div className="text-sm text-gray-700 dark:text-gray-300">
                                    Showing {((currentPage - 1) * filters.pageSize) + 1} to{' '}
                                    {Math.min(currentPage * filters.pageSize, totalItems)} of{' '}
                                    {totalItems} results
                                </div>
                                <Pagination
                                    total={totalItems}
                                    currentPage={currentPage}
                                    pageSize={filters.pageSize}
                                    onChange={handlePageChange}
                                />
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <HiOutlineUserGroup className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                            No groups found
                        </h3>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            {filters.search || filters.status !== 'all' 
                                ? 'Try adjusting your search or filter criteria.'
                                : 'Get started by creating a new vessel group.'
                            }
                        </p>
                    </div>
                )}
            </div>
        </Card>
    )
}
