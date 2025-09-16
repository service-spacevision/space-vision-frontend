'use client'

import { useMemo, useState, useCallback, useEffect, useRef } from 'react'
import { useMemo, useState, useCallback, useEffect, useRef } from 'react'
import { debounce } from 'lodash'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import {
    HiOutlinePencil,
    HiOutlineTrash,
    HiOutlineDotsVertical,
    HiOutlineSearch,
} from 'react-icons/hi'
import { SiCodeship } from 'react-icons/si'
import Input from '@/components/ui/Input'
import DataTable from '@/components/shared/DataTable'
import StatusBadge from '../../../../ui-components/status/_components/StatusBadge'
import type { Vessel, VesselFilterOptions } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'

interface VesselTableProps {
    vessels: Vessel[]
    loading?: boolean
    totalItems: number
    filters: VesselFilterOptions
    onPaginationChange: (page: number, pageSize: number) => void
    onSearchChange: (search: string) => void
    onSort: () => void
    onEdit: (vessel: Vessel) => void
    onDelete: (vessel: Vessel) => void
}

export default function VesselTable({
    vessels,
    loading = false,
    totalItems,
    filters,
    onPaginationChange,
    onSearchChange,
    onSort,
    onEdit,
    onDelete,
}: VesselTableProps) {
    // Local state for search input to prevent API calls on every keystroke
    const [searchInput, setSearchInput] = useState(filters.name || '')
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Ref to maintain focus on the search input
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [shouldMaintainFocus, setShouldMaintainFocus] = useState(false)

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            onSearchChange(searchTerm)
        }, 500), // 500ms delay
        [onSearchChange],
    )

    // Update local search input when filters.name changes (e.g., from external reset)
    useEffect(() => {
        setSearchInput(filters.name || '')
    }, [filters.name])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    // Handle search input change
    const handleSearchInputChange = (value: string) => {
        setSearchInput(value)
        setShouldMaintainFocus(true)
        debouncedSearch(value)
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    // Handle input focus
    const handleInputFocus = () => {
        setShouldMaintainFocus(true)
    }

    // Handle input blur
    const handleInputBlur = () => {
        setShouldMaintainFocus(false)
    }

    // Maintain focus after re-renders when user is actively typing
    useEffect(() => {
        if (
            shouldMaintainFocus &&
            searchInputRef.current &&
            document.activeElement !== searchInputRef.current
        ) {
            const cursorPosition = searchInputRef.current.selectionStart
            searchInputRef.current.focus()
            // Restore cursor position
            if (cursorPosition !== null) {
                searchInputRef.current.setSelectionRange(
                    cursorPosition,
                    cursorPosition,
                )
            }
        }
    }, [vessels, shouldMaintainFocus]) // Re-run when vessels data changes

<<<<<<< HEAD
    // Handle input focus
    const handleInputFocus = () => {
        setShouldMaintainFocus(true)
    }

    // Handle input blur
    const handleInputBlur = () => {
        setShouldMaintainFocus(false)
    }

    // Maintain focus after re-renders when user is actively typing
    useEffect(() => {
        if (
            shouldMaintainFocus &&
            searchInputRef.current &&
            document.activeElement !== searchInputRef.current
        ) {
            const cursorPosition = searchInputRef.current.selectionStart
            searchInputRef.current.focus()
            // Restore cursor position
            if (cursorPosition !== null) {
                searchInputRef.current.setSelectionRange(
                    cursorPosition,
                    cursorPosition,
                )
            }
        }
    }, [vessels, shouldMaintainFocus]) // Re-run when vessels data changes

=======
    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

>>>>>>> 26112ded4d7652715a4c6cc64310eeb838c795b6
    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])

    const getStatusBadge = (status: Vessel['status']) => {
        return <StatusBadge status={status} size="md" />
    }

    const ActionDropdown = useCallback(({ vessel }: { vessel: Vessel }) => (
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
            <Dropdown.Item onClick={() => onEdit(vessel)}>
                <HiOutlinePencil className="mr-2" />
                Edit Vessel
            </Dropdown.Item>
            <Dropdown.Item
                onClick={() => onDelete(vessel)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiOutlineTrash className="mr-2" />
                Delete Vessel
            </Dropdown.Item>
        </Dropdown>
    ), [onEdit, onDelete])

    const columns = useMemo<ColumnDef<Vessel>[]>(
        () => [
            {
                header: 'Vessel Details',
                accessorKey: 'name',
                enableSorting: true,
                cell: ({ row }) => {
                    const vessel = row.original
                    return (
                        <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                    <SiCodeship className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                    {vessel.name}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                    {vessel.vesselsKitNumber}
                                </div>
                            </div>
                        </div>
                    )
                },
            },
            {
                header: 'Subscription Plan',
                accessorKey: 'subscriptionPlan',
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="text-sm text-gray-900 dark:text-gray-100">
                        {row.original.subscriptionPlan}
                    </div>
                ),
            },
            {
                header: 'Group',
                accessorKey: 'groupName',
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                        {row.original.groupName}
                    </div>
                ),
            },
            {
                header: 'Status',
                accessorKey: 'status',
                enableSorting: true,
                cell: ({ row }) =>
                    getStatusBadge(row.original.status || 'active'),
            },
            {
                header: () => <div className="text-right">Actions</div>,
                id: 'actions',
                enableSorting: false,
                maxSize: 100,
                cell: ({ row }) => (
                    <div className="flex justify-end">
                        <ActionDropdown vessel={row.original} />
                    </div>
                ),
            },
        ],
        [],
    )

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
                            Vessels ({totalItems})
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manage your fleet vessels and subscription details
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Input
                                ref={searchInputRef}
                                ref={searchInputRef}
                                type="text"
                                placeholder="Search vessels..."
                                value={searchInput}
                                onChange={(e) =>
                                    handleSearchInputChange(e.target.value)
                                }
                                onFocus={handleInputFocus}
                                onBlur={handleInputBlur}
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
                    data={vessels}
                    loading={loading}
                    noData={vessels.length === 0 && !loading}
                    pagingData={{
                        total: totalItems,
                        pageIndex: filters.currentPage,
                        pageSize: filters.pageSize,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    onSort={handleSort}
                    customNoDataIcon={
                        <div className="text-center py-12">
                            <SiCodeship className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                No vessels found
                            </h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {filters.name
                                    ? 'Try adjusting your search criteria.'
                                    : 'Get started by adding a new vessel.'}
                            </p>
                        </div>
                    }
                />
            </div>
        </Card>
    )
}
