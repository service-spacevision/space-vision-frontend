'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { DatePicker } from '@/components/ui/DatePicker'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { HiOutlineFilter, HiOutlineX, HiOutlineRefresh } from 'react-icons/hi'
import type { VesselFilterOptions } from '../types'

interface FilterSidebarProps {
    filters: VesselFilterOptions
    onFiltersChange: (filters: VesselFilterOptions) => void
    onResetFilters: () => void
    className?: string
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

type DateRangeOption = {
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
    { value: 'all', label: 'All Groups' },
    { value: 'al-mabrouk', label: 'Al Mabrouk' },
    { value: 'mediterranean-fleet', label: 'Mediterranean Fleet' },
    { value: 'atlantic-group', label: 'Atlantic Group' },
    { value: 'pacific-vessels', label: 'Pacific Vessels' },
]

const planOptions: PlanOption[] = [
    { value: 'all', label: 'All Plans' },
    { value: 'basic', label: 'Basic Plan' },
    { value: 'standard', label: 'Standard Plan' },
    { value: 'premium', label: 'Premium Plan' },
    { value: 'unlimited', label: 'Unlimited Plan' },
]

const dateRangeOptions: DateRangeOption[] = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'last-90-days', label: 'Last 90 Days' },
    { value: 'custom', label: 'Custom Range' },
]

export default function FilterSidebar({
    filters,
    onFiltersChange,
    onResetFilters,
    className = ''
}: FilterSidebarProps) {
    const [tempFilters, setTempFilters] = useState<VesselFilterOptions>(filters)

    const handleFilterChange = <K extends keyof VesselFilterOptions>(
        key: K,
        value: VesselFilterOptions[K]
    ) => {
        const newFilters = {
            ...tempFilters,
            [key]: value,
            // Reset page when filtering
            ...(key !== 'page' && key !== 'pageSize' ? { page: 1 } : {}),
            // Reset custom dates if switching away from custom
            ...(key === 'dateRange' && value !== 'custom' ? {
                startDate: null,
                endDate: null
            } : {})
        }
        setTempFilters(newFilters)
    }

    const handleApplyFilters = () => {
        onFiltersChange(tempFilters)
    }

    const handleResetFilters = () => {
        onResetFilters()
        setTempFilters({
            search: '',
            status: 'all',
            group: 'all',
            subscriptionPlan: 'all',
            dateRange: 'all',
            startDate: null,
            endDate: null,
            page: 1,
            pageSize: 10,
        })
    }

    const hasActiveFilters = () => {
        return tempFilters.search !== '' ||
               tempFilters.status !== 'all' ||
               tempFilters.group !== 'all' ||
               tempFilters.subscriptionPlan !== 'all' ||
               tempFilters.dateRange !== 'all' ||
               tempFilters.startDate !== null ||
               tempFilters.endDate !== null
    }

    const getActiveFilterCount = () => {
        let count = 0
        if (tempFilters.search !== '') count++
        if (tempFilters.status !== 'all') count++
        if (tempFilters.group !== 'all') count++
        if (tempFilters.subscriptionPlan !== 'all') count++
        if (tempFilters.dateRange !== 'all') count++
        return count
    }

    return (
        <Card className={`p-6 h-fit ${className}`}>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <HiOutlineFilter className="text-lg text-primary" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Filters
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

                {/* Search */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Search
                    </label>
                    <Input
                        type="text"
                        placeholder="Search vessels..."
                        value={tempFilters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        suffix={
                            tempFilters.search && (
                                <HiOutlineX 
                                    className="cursor-pointer text-gray-400 hover:text-gray-600"
                                    onClick={() => handleFilterChange('search', '')}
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
                        value={statusOptions.filter(option => option.value === tempFilters.status)}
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
                        value={groupOptions.filter(option => option.value === tempFilters.group)}
                        onChange={(option) => handleFilterChange('group', option?.value || 'all')}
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
                        value={planOptions.filter(option => option.value === tempFilters.subscriptionPlan)}
                        onChange={(option) => handleFilterChange('subscriptionPlan', option?.value || 'all')}
                        isSearchable={false}
                    />
                </div>

                {/* Date Range Filter */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Date Range (Created)
                    </label>
                    <Select<DateRangeOption>
                        options={dateRangeOptions}
                        value={dateRangeOptions.filter(option => option.value === tempFilters.dateRange)}
                        onChange={(option) => handleFilterChange('dateRange', option?.value || 'all')}
                        isSearchable={false}
                    />
                </div>

                {/* Custom Date Range */}
                {tempFilters.dateRange === 'custom' && (
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Start Date
                            </label>
                            <DatePicker
                                value={tempFilters.startDate}
                                onChange={(date) => handleFilterChange('startDate', date)}
                                placeholder="Select start date"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                End Date
                            </label>
                            <DatePicker
                                value={tempFilters.endDate}
                                onChange={(date) => handleFilterChange('endDate', date)}
                                placeholder="Select end date"
                                disableDate={(date: Date) => 
                                    tempFilters.startDate ? date < tempFilters.startDate : false
                                }
                            />
                        </div>
                    </div>
                )}

                {/* Apply Filters Button */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button
                        variant="solid"
                        size="sm"
                        className="w-full"
                        onClick={handleApplyFilters}
                    >
                        Apply Filters
                    </Button>
                </div>
            </div>
        </Card>
    )
}
