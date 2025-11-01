'use client'

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineFilter, HiOutlineRefresh } from 'react-icons/hi'
import type { VesselFilterOptions } from '../types'
import { useAllVesselGroups } from '../../group-overview/_api/useGroup'
import SubscriptionPlanInput from './SubscriptionPlanInput'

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

type MikrotikFilterOption = {
    value: 'all' | 'mikrotik' | 'non-mikrotik'
    label: string
}

const statusOptions: StatusOption[] = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active', color: 'green' },
    { value: 'inactive', label: 'Inactive', color: 'red' },
    { value: 'maintenance', label: 'Maintenance', color: 'yellow' },
]

const mikrotikFilterOptions: MikrotikFilterOption[] = [
    { value: 'all', label: 'All Routers' },
    { value: 'mikrotik', label: 'Mikrotik Only' },
    { value: 'non-mikrotik', label: 'Non-Mikrotik' },
]

export default function FilterModal({
    isOpen,
    onClose,
    filters,
    onFiltersChange,
    onResetFilters
}: FilterModalProps) {
    // Local state for temporary filters (only applied on submit)
    const [tempFilters, setTempFilters] = useState<VesselFilterOptions>(filters)

    // Fetch groups dynamically
    const {
        data: groupsData,
        isLoading: loadingGroups
    } = useAllVesselGroups()

    // Update temp filters when modal opens or filters prop changes
    useEffect(() => {
        if (isOpen) {
            setTempFilters(filters)
        }
    }, [isOpen, filters])

    // Memoized group options
    const groupOptions = useMemo(() => {
        const defaultOptions = [{ value: '', label: 'All Groups' }]

        if (!groupsData?.success || !groupsData?.data) {
            return defaultOptions
        }

        const options = [
            ...defaultOptions,
            ...groupsData.data.map(group => ({
                value: group.id.toString(),
                label: group.groupName
            }))
        ]

        return options
    }, [groupsData])

    const handleFilterChange = <K extends keyof VesselFilterOptions>(
        key: K,
        value: VesselFilterOptions[K]
    ) => {
        setTempFilters(prev => ({
            ...prev,
            [key]: value,
            // Reset page when filtering
            ...(key !== 'currentPage' && key !== 'pageSize' ? { currentPage: 1 } : {})
        }))
    }

    const handleApplyFilters = () => {
        onFiltersChange(tempFilters)
        onClose()
    }

    const handleResetFilters = () => {
        const resetFilters: VesselFilterOptions = {
            name: '',
            vesselsKitNumber: '',
            subscriptionPlan: '',
            groupId: undefined,
            deviceId: '',
            currentPage: 1,
            pageSize: 10,
            status: 'all',
            mikrotikFilter: 'all',
        }
        setTempFilters(resetFilters)
        onResetFilters()
    }

    const hasActiveFilters = () => {
        return (tempFilters.name && tempFilters.name !== '') ||
            (tempFilters.vesselsKitNumber && tempFilters.vesselsKitNumber !== '') ||
            (tempFilters.subscriptionPlan && tempFilters.subscriptionPlan !== '') ||
            (tempFilters.deviceId && tempFilters.deviceId !== '') ||
            (tempFilters.status && tempFilters.status !== 'all') ||
            (tempFilters.mikrotikFilter && tempFilters.mikrotikFilter !== 'all') ||
            (tempFilters.groupId !== undefined)
    }

    const getActiveFilterCount = () => {
        let count = 0
        if (tempFilters.name && tempFilters.name !== '') count++
        if (tempFilters.vesselsKitNumber && tempFilters.vesselsKitNumber !== '') count++
        if (tempFilters.subscriptionPlan && tempFilters.subscriptionPlan !== '') count++
        if (tempFilters.deviceId && tempFilters.deviceId !== '') count++
        if (tempFilters.status && tempFilters.status !== 'all') count++
        if (tempFilters.mikrotikFilter && tempFilters.mikrotikFilter !== 'all') count++
        if (tempFilters.groupId !== undefined) count++
        return count
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={onClose}
            onClose={onClose}
            width={800}
            closable={true}
        >
            <div className="flex flex-col max-h-[85vh]">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <HiOutlineFilter className="text-lg text-primary" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Filter Vessels
                        </h3>
                        {hasActiveFilters() && (
                            <Badge className="ml-2 bg-primary text-white py-2 px-4 rounded-full">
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

                {/* Content - Two columns side by side */}
                <div className="p-6 flex-1 min-h-0">
                    <div className="grid grid-cols-2 gap-8 h-full">
                        {/* Left Column - Text Inputs */}
                        <div className="space-y-6">
                            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                                Search Fields
                            </h4>
                            
                            {/* Search by Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Vessel Name
                                </label>
                                <Input
                                    key={'vessel-name-input'} // Key added to force remount and reset internal state
                                    type="text"
                                    placeholder="Search by vessel name..."
                                    value={tempFilters.name || ''}
                                    onChange={(e) => handleFilterChange('name', e.target.value)}
                                    // suffix={
                                    //     tempFilters.name && (
                                    //         <HiOutlineX
                                    //             className="cursor-pointer text-gray-400 hover:text-gray-600"
                                    //             onClick={() => handleFilterChange('name', '')}
                                    //         />
                                    //     )
                                    // }
                                />
                            </div>

                            {/* Search by KITP Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    KITP Number
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Search by KITP number..."
                                    value={tempFilters.vesselsKitNumber || ''}
                                    onChange={(e) => handleFilterChange('vesselsKitNumber', e.target.value)}
                                    // suffix={
                                    //     tempFilters.vesselsKitNumber && (
                                    //         <HiOutlineX
                                    //             className="cursor-pointer text-gray-400 hover:text-gray-600"
                                    //             onClick={() => handleFilterChange('vesselsKitNumber', '')}
                                    //         />
                                    //     )
                                    // }
                                />
                            </div>

                            {/* Device ID */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Device ID
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Search by device ID..."
                                    value={tempFilters.deviceId || ''}
                                    onChange={(e) => handleFilterChange('deviceId', e.target.value)}
                                    // suffix={
                                    //     tempFilters.deviceId && (
                                    //         <HiOutlineX
                                    //             className="cursor-pointer text-gray-400 hover:text-gray-600"
                                    //             onClick={() => handleFilterChange('deviceId', '')}
                                    //         />
                                    //     )
                                    // }
                                />
                            </div>
                        </div>

                        {/* Right Column - Dropdown Selectors */}
                        <div className="space-y-6">
                            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                                Filter Options
                            </h4>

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
                                    menuPosition="fixed"
                                    menuPlacement="auto"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                                    styles={{
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                        menu: (base) => ({ ...base, zIndex: 9999 })
                                    }}
                                    
                                />
                            </div>

                            {/* Group Filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Group
                                </label>
                                <Select<GroupOption>
                                    placeholder={loadingGroups ? 'Loading groups...' : 'Select group'}
                                    options={groupOptions}
                                    value={groupOptions.filter(option => option.value === (tempFilters.groupId?.toString() || ''))}
                                    onChange={(option) => handleFilterChange('groupId', option?.value ? parseInt(option.value) : undefined)}
                                    isSearchable={false}
                                    isDisabled={loadingGroups}
                                    menuPosition="fixed"
                                    menuPlacement="auto"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                                    styles={{
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                        menu: (base) => ({ ...base, zIndex: 9999 })
                                    }}
                                />
                            </div>

                            {/* Subscription Plan Filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Subscription Plan
                                </label>
                                <SubscriptionPlanInput
                                    value={tempFilters.subscriptionPlan || ''}
                                    onChange={(value) => handleFilterChange('subscriptionPlan', value)}
                                    disabled={false}
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Leave empty to show all plans
                                </p>
                            </div>

                            {/* Mikrotik Filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Router Type
                                </label>
                                <Select<MikrotikFilterOption>
                                    options={mikrotikFilterOptions}
                                    value={mikrotikFilterOptions.filter(option => option.value === (tempFilters.mikrotikFilter || 'all'))}
                                    onChange={(option) => handleFilterChange('mikrotikFilter', option?.value || 'all')}
                                    isSearchable={false}
                                    menuPosition="fixed"
                                    menuPlacement="auto"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                                    styles={{
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                        menu: (base) => ({ ...base, zIndex: 9999 })
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 p-6 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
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