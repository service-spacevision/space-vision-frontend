'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { HiOutlineSearch, HiOutlineX, HiOutlineSortAscending, HiOutlineSortDescending } from 'react-icons/hi'
import type { GroupFilterOptions } from '../types'

interface FilterSectionProps {
    filters: GroupFilterOptions
    onUpdateFilter: <K extends keyof GroupFilterOptions>(key: K, value: GroupFilterOptions[K]) => void
    onResetFilters: () => void
    totalResults: number
}

type StatusOption = {
    value: string
    label: string
}

type SortOption = {
    value: 'name' | 'vesselCount' | 'createdAt' | 'lastActivity'
    label: string
}

type PageSizeOption = {
    value: number
    label: string
}

const statusOptions: StatusOption[] = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
]

const sortOptions: SortOption[] = [
    { value: 'name', label: 'Group Name' },
    { value: 'vesselCount', label: 'Vessel Count' },
    { value: 'createdAt', label: 'Created Date' },
    { value: 'lastActivity', label: 'Last Activity' },
]

const pageSizeOptions: PageSizeOption[] = [
    { value: 10, label: '10 per page' },
    { value: 20, label: '20 per page' },
    { value: 50, label: '50 per page' },
    { value: 100, label: '100 per page' },
]

export default function FilterSection({ 
    filters, 
    onUpdateFilter, 
    onResetFilters, 
    totalResults 
}: FilterSectionProps) {
    const [isMounted, setIsMounted] = useState(false)
    
    useEffect(() => {
        setIsMounted(true)
    }, [])
    
    const hasActiveFilters = filters.search || filters.status !== 'all'

    return (
        <Card className="p-6 mb-6">
            <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Filter Groups
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {totalResults} group{totalResults !== 1 ? 's' : ''} found
                        </p>
                    </div>
                    {hasActiveFilters && (
                        <Button
                            variant="plain"
                            size="sm"
                            onClick={onResetFilters}
                            icon={<HiOutlineX />}
                        >
                            Clear Filters
                        </Button>
                    )}
                </div>

                {/* Filter Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                    {/* Search */}
                    <div className="lg:col-span-2">
                        <Input
                            type="text"
                            placeholder="Search groups..."
                            value={filters.search}
                            onChange={(e) => onUpdateFilter('search', e.target.value)}
                            prefix={<HiOutlineSearch className="text-gray-400" />}
                            size="sm"
                        />
                    </div>

                    {/* Only render Select components after hydration */}
                    {isMounted ? (
                        <>
                            {/* Status Filter */}
                            <div>
                                <Select<StatusOption>
                                    options={statusOptions}
                                    value={statusOptions.filter(option => option.value === filters.status)}
                                    onChange={(option) => onUpdateFilter('status', option?.value || 'all')}
                                    isSearchable={false}
                                    placeholder="Status"
                                />
                            </div>

                            {/* Sort By */}
                            <div>
                                <Select<SortOption>
                                    options={sortOptions}
                                    value={sortOptions.filter(option => option.value === filters.sortBy)}
                                    onChange={(option) => onUpdateFilter('sortBy', option?.value || 'name')}
                                    isSearchable={false}
                                    placeholder="Sort by"
                                />
                            </div>

                            {/* Page Size */}
                            <div>
                                <Select<PageSizeOption>
                                    options={pageSizeOptions}
                                    value={pageSizeOptions.filter(option => option.value === filters.pageSize)}
                                    onChange={(option) => onUpdateFilter('pageSize', option?.value || 10)}
                                    isSearchable={false}
                                    placeholder="Page size"
                                />
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Placeholder divs for SSR */}
                            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                        </>
                    )}

                    {/* Sort Order */}
                    <div>
                        <Button
                            variant="default"
                            size="sm"
                            onClick={() => onUpdateFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
                            icon={filters.sortOrder === 'asc' ? <HiOutlineSortAscending /> : <HiOutlineSortDescending />}
                            className="w-full justify-center"
                        >
                            {filters.sortOrder === 'asc' ? 'Asc' : 'Desc'}
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    )
}
