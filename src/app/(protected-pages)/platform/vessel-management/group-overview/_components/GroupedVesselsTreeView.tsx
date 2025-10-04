'use client'

import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { debounce } from 'lodash'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Dropdown } from '@/components/ui/Dropdown'
import Input from '@/components/ui/Input'
import Pagination from '@/components/ui/Pagination'
import {
    HiOutlineChevronDown,
    HiOutlineChevronRight,
    HiOutlineUserGroup,
    HiOutlineCollection,
    HiOutlineSearch,
    HiOutlinePencil,
    HiOutlineTrash,
    HiOutlineDotsVertical,
    HiOutlineClipboardList,
    HiOutlineWifi
} from 'react-icons/hi'
import type { GroupWithVessels, Vessel, GetGroupedVesselsParams } from '../types'

interface GroupedVesselsTreeViewProps {
    groupedData: GroupWithVessels[]
    loading?: boolean
    filters: GetGroupedVesselsParams
    totalItems?: number
    onSearchChange: (search: string) => void
    onPaginationChange: (page: number, pageSize: number) => void
    onEditGroup: (group: GroupWithVessels) => void
    onDeleteGroup: (group: GroupWithVessels) => void
    onEditVessel?: (vessel: Vessel) => void
    onDeleteVessel?: (vessel: Vessel) => void
}

interface ExpandedState {
    [groupId: number]: boolean
}

export default function GroupedVesselsTreeView({
    groupedData,
    loading = false,
    filters,
    totalItems = 0,
    onSearchChange,
    onPaginationChange,
    onEditGroup,
    onDeleteGroup,
    onEditVessel,
    onDeleteVessel
}: GroupedVesselsTreeViewProps) {
    // Local state for search input to prevent API calls on every keystroke
    const [searchInput, setSearchInput] = useState(filters.search || '')
    const [expandedGroups, setExpandedGroups] = useState<ExpandedState>({})
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            onSearchChange(searchTerm)
        }, 500),
        [onSearchChange]
    )

    // Update local search input when filters.search changes
    useEffect(() => {
        setSearchInput(filters.search || '')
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

    // Auto-expand groups that have search matches
    useEffect(() => {
        if (filters.search && groupedData.length > 0) {
            const newExpandedState: ExpandedState = {}
            groupedData.forEach(group => {
                const hasMatchingVessel = group.vessels.some(vessel =>
                    vessel.name.toLowerCase().includes(filters.search!.toLowerCase()) ||
                    vessel.vesselsKitNumber.toLowerCase().includes(filters.search!.toLowerCase())
                )
                if (hasMatchingVessel || group.groupName.toLowerCase().includes(filters.search!.toLowerCase())) {
                    newExpandedState[group.id] = true
                }
            })
            setExpandedGroups(prev => ({ ...prev, ...newExpandedState }))
        }
    }, [filters.search, groupedData])

    const toggleGroupExpansion = (groupId: number) => {
        setExpandedGroups(prev => ({
            ...prev,
            [groupId]: !prev[groupId]
        }))
    }

    const expandAll = () => {
        const newState: ExpandedState = {}
        groupedData.forEach(group => {
            newState[group.id] = true
        })
        setExpandedGroups(newState)
    }

    const collapseAll = () => {
        setExpandedGroups({})
    }

    // Calculate totals
    const totalGroups = groupedData.length
    const totalVessels = groupedData.reduce((acc, group) => acc + group.vessels.length, 0)

    // Page size options
    const pageSizeOptions = [
        { value: 5, label: '5 per page' },
        { value: 10, label: '10 per page' },
        { value: 20, label: '20 per page' },
        { value: 50, label: '50 per page' },
    ]

    const GroupActionDropdown = useCallback(({ group }: { group: GroupWithVessels }) => (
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
            <Dropdown.Item onClick={() => onEditGroup(group)}>
                <HiOutlinePencil className="mr-2" />
                Edit Group
            </Dropdown.Item>
            <Dropdown.Item
                onClick={() => onDeleteGroup(group)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiOutlineTrash className="mr-2" />
                Delete Group
            </Dropdown.Item>
        </Dropdown>
    ), [onEditGroup, onDeleteGroup])

    const VesselActionDropdown = useCallback(({ vessel }: { vessel: Vessel }) => (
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
            {onEditVessel && (
                <Dropdown.Item onClick={() => onEditVessel(vessel)}>
                    <HiOutlinePencil className="mr-2" />
                    Edit Vessel
                </Dropdown.Item>
            )}
            {onDeleteVessel && (
                <Dropdown.Item
                    onClick={() => onDeleteVessel(vessel)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                    <HiOutlineTrash className="mr-2" />
                    Delete Vessel
                </Dropdown.Item>
            )}
        </Dropdown>
    ), [onEditVessel, onDeleteVessel])

    if (loading) {
        return (
            <Card className="p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="space-y-3">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="space-y-2">
                                <div className="h-12 bg-gray-200 rounded"></div>
                                <div className="ml-8 space-y-1">
                                    <div className="h-8 bg-gray-100 rounded"></div>
                                    <div className="h-8 bg-gray-100 rounded"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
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
                            Vessel Groups & Vessels
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {totalGroups} groups • {totalVessels} vessels
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                            <Button
                                variant="solid"
                                size="sm"
                                onClick={expandAll}
                                disabled={loading}
                            >
                                Expand All
                            </Button>
                            <Button
                                variant="plain"
                                size="sm"
                                onClick={collapseAll}
                                disabled={loading}
                            >
                                Collapse All
                            </Button>
                        </div>
                        <div className="relative">
                            <Input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Search groups and vessels..."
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

                {/* Tree View */}
                <div className="space-y-2">
                    {groupedData.length === 0 ? (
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
                    ) : (
                        groupedData.map((group) => {
                            const isExpanded = expandedGroups[group.id]
                            const hasVessels = group.vessels.length > 0

                            return (
                                <div key={group.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                                    {/* Group Header */}
                                    <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                                        <div className="flex items-center space-x-3 flex-1">
                                            <Button
                                                variant="plain"
                                                size="xs"
                                                onClick={() => toggleGroupExpansion(group.id)}
                                                disabled={!hasVessels}
                                                className="p-1"
                                            >
                                                {hasVessels ? (
                                                    isExpanded ? (
                                                        <HiOutlineChevronDown className="w-4 h-4" />
                                                    ) : (
                                                        <HiOutlineChevronRight className="w-4 h-4" />
                                                    )
                                                ) : (
                                                    <div className="w-4 h-4" />
                                                )}
                                            </Button>
                                            <div className="flex-shrink-0">
                                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                                    <HiOutlineUserGroup className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center space-x-2">
                                                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                                        {group.groupName}
                                                    </h3>
                                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                                                        {group.vessels.length} vessel{group.vessels.length !== 1 ? 's' : ''}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                    Created {new Date(group.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <GroupActionDropdown group={group} />
                                    </div>

                                    {/* Vessels List */}
                                    {isExpanded && hasVessels && (
                                        <div className="bg-white dark:bg-gray-900">
                                            {group.vessels.map((vessel, index) => (
                                                <div
                                                    key={vessel.id}
                                                    className={`px-4 py-3 pl-16 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                                                        index !== group.vessels.length - 1
                                                            ? 'border-b border-gray-100 dark:border-gray-800'
                                                            : ''
                                                    }`}
                                                >
                                                    <div className="flex items-center space-x-3 flex-1">
                                                        <div className="flex-shrink-0">
                                                            <div className="w-6 h-6 bg-green-100 dark:bg-green-900/20 rounded-md flex items-center justify-center">
                                                                <HiOutlineWifi className="w-3 h-3 text-green-600 dark:text-green-400" />
                                                            </div>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center space-x-2">
                                                                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                                                    {vessel.name}
                                                                </h4>
                                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">
                                                                    {vessel.subscriptionPlan}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center space-x-4 mt-0.5">
                                                                <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                                                                    <HiOutlineClipboardList className="w-3 h-3 mr-1" />
                                                                    {vessel.vesselsKitNumber}
                                                                </p>
                                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                                    Added {new Date(vessel.createdAt).toLocaleDateString()}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {(onEditVessel || onDeleteVessel) && (
                                                        <VesselActionDropdown vessel={vessel} />
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Empty State for Group */}
                                    {isExpanded && !hasVessels && (
                                        <div className="bg-white dark:bg-gray-900 px-4 py-8 text-center">
                                            <HiOutlineCollection className="mx-auto h-8 w-8 text-gray-400 dark:text-gray-500" />
                                            <h4 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                                No vessels in this group
                                            </h4>
                                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                Add vessels to this group to get started.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )
                        })
                    )}
                </div>

                {/* Pagination */}
                {!loading && totalItems > 0 && (
                    <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-4">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                                Showing {((filters.currentPage || 1) - 1) * (filters.pageSize || 10) + 1} to{' '}
                                {Math.min((filters.currentPage || 1) * (filters.pageSize || 10), totalItems)} of{' '}
                                {totalItems} groups
                            </div>
                            <select
                                value={filters.pageSize || 10}
                                onChange={(e) => onPaginationChange(1, Number(e.target.value))}
                                disabled={loading}
                                className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {pageSizeOptions.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <Pagination
                            currentPage={filters.currentPage || 1}
                            total={totalItems}
                            pageSize={filters.pageSize || 10}
                            onChange={(page) => onPaginationChange(page, filters.pageSize || 10)}
                        />
                    </div>
                )}
            </div>
        </Card>
    )
}