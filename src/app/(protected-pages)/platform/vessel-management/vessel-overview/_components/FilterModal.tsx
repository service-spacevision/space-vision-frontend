'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import { Dialog } from '@/components/ui/Dialog'
import { HiOutlineFilter, HiOutlineX, HiOutlineRefresh } from 'react-icons/hi'
import type { VesselFilterOptions } from '../types'

interface FilterModalProps {
    isOpen: boolean
    onClose: () => void
    filters: VesselFilterOptions
    onFiltersChange: (filters: VesselFilterOptions) => void
    onResetFilters: () => void
}

type StatusOption = {
    value: string
    label: string
    color?: string
}

type GroupOption = {
    value: string
    label: string
}

type PlanOption = {
    value: string
    label: string
}

const statusOptions: StatusOption[] = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active', color: 'green' },
    { value: 'inactive', label: 'Inactive', color: 'red' },
    { value: 'maintenance', label: 'Maintenance', color: 'yellow' },
]

const groupOptions: GroupOption[] = [
    { value: '', label: 'All Groups' },
    { value: '1', label: 'Al Mabrouk' },
    { value: '2', label: 'Mediterranean Fleet' },
    { value: '3', label: 'Atlantic Group' },
    { value: '4', label: 'Pacific Vessels' },
]

const planOptions: PlanOption[] = [
    { value: 'all', label: 'All Plans' },
    { value: 'Basic Plan', label: 'Basic Plan' },
    { value: 'Standard Plan', label: 'Standard Plan' },
    { value: 'Premium Plan', label: 'Premium Plan' },
    { value: 'Unlimited Plan', label: 'Unlimited Plan' },
]

export default function FilterModal({
    isOpen,
    onClose,
    filters,
    onFiltersChange,
    onResetFilters
}: FilterModalProps) {
    const [tempFilters, setTempFilters] = useState<VesselFilterOptions>(filters)

    const handleFilterChange = <K extends keyof VesselFilterOptions>(
        key: K,
        value: VesselFilterOptions[K]
    ) => {
        const newFilters = {
            ...tempFilters,
            [key]: value,
            // Reset page when filtering
            ...(key !== 'currentPage' && key !== 'pageSize' ? { currentPage: 1 } : {})
        }
        setTempFilters(newFilters)
    }

    const handleApplyFilters = () => {
        onFiltersChange(tempFilters)
        onClose()
    }

    const handleResetFilters = () => {
        onResetFilters()
        setTempFilters({
            name: '',
            groupId: undefined,
            subscriptionPlan: '',
            currentPage: 1,
            pageSize: 10,
            status: 'all',
        })
    }

    const hasActiveFilters = () => {
        return (tempFilters.name && tempFilters.name !== '') ||
            (tempFilters.status && tempFilters.status !== 'all') ||
            (tempFilters.groupId !== undefined) ||
            (tempFilters.subscriptionPlan && tempFilters.subscriptionPlan !== 'all')
    }

    const getActiveFilterCount = () => {
        let count = 0
        if (tempFilters.name && tempFilters.name !== '') count++
        if (tempFilters.status && tempFilters.status !== 'all') count++
        if (tempFilters.groupId !== undefined) count++
        if (tempFilters.subscriptionPlan && tempFilters.subscriptionPlan !== 'all') count++
        return count
    }

    // Update tempFilters when modal opens with current filters
    const handleModalOpen = () => {
        setTempFilters(filters)
    }

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            onAfterOpen={handleModalOpen}
        >
            <div className="flex flex-col h-full max-h-[80vh]">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                        <HiOutlineFilter className="text-lg text-primary" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Filter Vessels
                        </h3>
                        {hasActiveFilters() && (
                            <Badge className="ml-2 bg-primary text-white">
                                {getActiveFilterCount()}
                            </Badge>
                        )}
                    </div>
                    {hasActiveFilters() && (
                        <Button
                            size="xs"
                            variant="plain"
                            icon={<HiOutlineRefresh />}
                            onClick={handleResetFilters}
                            title="Reset all filters"
                        />
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="space-y-6">
                        {/* Search */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Search
                            </label>
                            <Input
                                type="text"
                                placeholder="Search vessels..."
                                value={tempFilters.name || ''}
                                onChange={(e) => handleFilterChange('name', e.target.value)}
                                suffix={
                                    tempFilters.name && (
                                        <HiOutlineX
                                            className="cursor-pointer text-gray-400 hover:text-gray-600"
                                            onClick={() => handleFilterChange('name', '')}
                                        />
                                    )
                                }
                            />
                        </div>

                        {/* Status Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Status
                            </label>
                            <Select<StatusOption>
                                options={statusOptions}
                                value={statusOptions.filter(option => option.value === (tempFilters.status || 'all'))}
                                onChange={(option) => handleFilterChange('status', option?.value || 'all')}
                                isSearchable={false}
                            />
                        </div>

                        {/* Group Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Group
                            </label>
                            <Select<GroupOption>
                                options={groupOptions}
                                value={groupOptions.filter(option => option.value === (tempFilters.groupId?.toString() || ''))}
                                onChange={(option) => handleFilterChange('groupId', option?.value ? parseInt(option.value) : undefined)}
                                isSearchable={false}
                            />
                        </div>

                        {/* Subscription Plan Filter */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Subscription Plan
                            </label>
                            <Select<PlanOption>
                                options={planOptions}
                                value={planOptions.filter(option => option.value === (tempFilters.subscriptionPlan || 'all'))}
                                onChange={(option) => handleFilterChange('subscriptionPlan', option?.value || 'all')}
                                isSearchable={false}
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
                    <Button
                        variant="default"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <div className="flex items-center gap-3">
                        {hasActiveFilters() && (
                            <Button
                                variant="plain"
                                onClick={handleResetFilters}
                            >
                                Reset
                            </Button>
                        )}
                        <Button
                            variant="solid"
                            onClick={handleApplyFilters}
                        >
                            Apply Filters
                        </Button>
                    </div>
                </div>
            </div>
        </Dialog>
    )
}