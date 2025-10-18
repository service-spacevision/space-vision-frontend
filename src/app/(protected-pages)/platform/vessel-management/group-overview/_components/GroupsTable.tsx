'use client'

import { useMemo, useState, useCallback, useEffect, useRef } from 'react'
import { debounce } from 'lodash'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import {
    HiOutlinePencil,
    HiOutlineTrash,
    HiOutlineDotsVertical,
    HiOutlineUserGroup,
    HiOutlineSearch
} from 'react-icons/hi'
import Input from '@/components/ui/Input'
import DataTable from '@/components/shared/DataTable'
import type { VesselGroup, GroupFilterOptions } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'
import StatusBadge from '../../../../ui-components/status/_components/StatusBadge'
import Switcher from '@/components/ui/Switcher/Switcher'
import { useSystemUser } from '@/hooks/useSystemUser'

interface GroupsTableProps {
    groups: VesselGroup[]
    loading?: boolean
    totalItems: number
    filters: GroupFilterOptions
    onPaginationChange: (page: number, pageSize: number) => void
    onSearchChange: (search: string) => void
    onSort: () => void
    onEdit: (group: VesselGroup) => void
    onDelete: (group: VesselGroup) => void
    onToggleActive?: (group: VesselGroup, isActive: boolean) => void
}

export default function GroupsTable({
    groups,
    loading = false,
    totalItems,
    filters,
    onPaginationChange,
    onSearchChange,
    onSort,
    onEdit,
    onDelete,
    onToggleActive
}: GroupsTableProps) {
    // Local state for search input to prevent API calls on every keystroke
    const [searchInput, setSearchInput] = useState(filters.search)
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            onSearchChange(searchTerm)
        }, 500), // 500ms delay
        [onSearchChange]
    )

    // Update local search input when filters.search changes (e.g., from external reset)
    useEffect(() => {
        setSearchInput(filters.search)
    }, [filters.search])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    // Handle search input change
    const handleSearchInputChange = (value: string) => {
        setSearchInput(value)
        debouncedSearch(value)
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])


    // Add system user check
    const isSystemUser = useSystemUser()
    
    const getStatusBadge = (group: VesselGroup) => {
        // Determine status based on isActive flag
        const status = group.isActive ? 'active' : 'inactive'
        return <StatusBadge status={status} size="md" />
    }
    
    const handleToggleActive = useCallback((group: VesselGroup, isActive: boolean) => {
        if (onToggleActive) {
            onToggleActive(group, isActive)
        }
    }, [onToggleActive])

    const ActionDropdown = useCallback(({ group }: { group: VesselGroup }) => (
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
    ), [onEdit, onDelete])

    const columns = useMemo<ColumnDef<VesselGroup>[]>(() => [
        {
            header: 'Group Details',
            accessorKey: 'name',
            enableSorting: true,
            cell: ({ row }) => {
                const group = row.original
                return (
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
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Status',
            accessorKey: 'status',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="flex items-center space-x-2">
                    {getStatusBadge(row.original)}
                    {isSystemUser && (
                        <Switcher
                            checked={row.original.isActive}
                            onChange={(checked) => handleToggleActive(row.original, checked)}
                            disabled={loading}
                            className="ml-2"
                        />
                    )}
                </div>
            )
        },
        {
            header: () => <div className="text-right">Actions</div>,
            id: 'actions',
            enableSorting: false,
            maxSize: 100,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <ActionDropdown group={row.original} />
                </div>
            )
        }
    ], [ActionDropdown, handleToggleActive, isSystemUser, loading])

    const handlePaginationChange = (page: number) => {
        onPaginationChange(page, filters.pageSize)
    }

    const handleSelectChange = (pageSize: number) => {
        onPaginationChange(1, pageSize)
    }

    const handleSort = () => {
        onSort()
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Vessel Groups ({totalItems})
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manage and organize your vessel groups
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Search groups..."
                                value={searchInput}
                                onChange={(e) => handleSearchInputChange(e.target.value)}
                                onFocus={handleSearchFocus}
                                onBlur={handleSearchBlur}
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
                    data={groups}
                    loading={loading}
                    noData={groups.length === 0 && !loading}
                    pagingData={{
                        total: totalItems,
                        pageIndex: filters.page,
                        pageSize: filters.pageSize,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    customNoDataIcon={
                        <div className="text-center py-12">
                            <HiOutlineUserGroup className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                No groups found
                            </h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {filters.search
                                    ? 'Try adjusting your search criteria.'
                                    : 'Get started by creating a new vessel group.'
                                }
                            </p>
                        </div>
                    }
                />
            </div>
        </Card>
    )
}