'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineFilter, HiOutlineRefresh } from 'react-icons/hi'
import type { GetPinsParams } from '../types'

interface PinFilterModalProps {
    isOpen: boolean
    onClose: () => void
    filters: Omit<GetPinsParams, 'page' | 'pageSize'>
    onFiltersChange: (filters: Omit<GetPinsParams, 'page' | 'pageSize'>) => void
    onResetFilters: () => void
}

type TypeOption = {
    value: string
    label: string
}

const typeOptions: TypeOption[] = [
    { value: '', label: 'All Types' },
    { value: 'mikrotik', label: 'Mikrotik' },
    { value: 'other', label: 'Other' }
]

export default function PinFilterModal({
    isOpen,
    onClose,
    filters,
    onFiltersChange,
    onResetFilters
}: PinFilterModalProps) {
    // Local state for temporary filters (only applied on submit)
    const [tempFilters, setTempFilters] = useState<Omit<GetPinsParams, 'page' | 'pageSize'>>(filters)

    // Update temp filters when modal opens or filters prop changes
    useEffect(() => {
        if (isOpen) {
            setTempFilters(filters)
        }
    }, [isOpen, filters])

    const handleFilterChange = <K extends keyof Omit<GetPinsParams, 'page' | 'pageSize'>>(
        key: K,
        value: Omit<GetPinsParams, 'page' | 'pageSize'>[K]
    ) => {
        setTempFilters(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleApplyFilters = () => {
        onFiltersChange(tempFilters)
        onClose()
    }

    const handleResetFilters = () => {
        const resetFilters: Omit<GetPinsParams, 'page' | 'pageSize'> = {}
        setTempFilters(resetFilters)
        onResetFilters()
    }

    const hasActiveFilters = () => {
        return (tempFilters.type !== undefined) ||
            (tempFilters.vessel_name && tempFilters.vessel_name !== '') ||
            (tempFilters.username && tempFilters.username !== '') ||
            (tempFilters.generated_by && tempFilters.generated_by !== '') ||
            (tempFilters.vessel_id !== undefined && tempFilters.vessel_id !== null)
    }

    const getActiveFilterCount = () => {
        let count = 0
        if (tempFilters.type !== undefined) count++
        if (tempFilters.vessel_name && tempFilters.vessel_name !== '') count++
        if (tempFilters.username && tempFilters.username !== '') count++
        if (tempFilters.generated_by && tempFilters.generated_by !== '') count++
        if (tempFilters.vessel_id !== undefined && tempFilters.vessel_id !== null) count++
        return count
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={onClose}
            width={800}
            closable={true}
        >
            <div className="flex flex-col max-h-[85vh]">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
                    <div className="flex items-center gap-2">
                        <HiOutlineFilter className="text-lg text-primary" />
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Filter PINs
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
                            
                            {/* Search by Vessel Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Vessel Name
                                </label>
                                <Input
                                    key={'vessel-name-input'} // Key added to force remount and reset internal state
                                    type="text"
                                    placeholder="Search by vessel name..."
                                    value={tempFilters.vessel_name || ''}
                                    onChange={(e) => handleFilterChange('vessel_name', e.target.value)}
                                />
                            </div>

                            {/* Search by Username */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Username
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Search by username..."
                                    value={tempFilters.username || ''}
                                    onChange={(e) => handleFilterChange('username', e.target.value)}
                                />
                            </div>

                            {/* Search by Generated By */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Generated By
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Search by generated by..."
                                    value={tempFilters.generated_by || ''}
                                    onChange={(e) => handleFilterChange('generated_by', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Right Column - Dropdown Selectors and Additional Inputs */}
                        <div className="space-y-6">
                            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide">
                                Filter Options
                            </h4>

                            {/* Type Filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Type
                                </label>
                                <Select<TypeOption>
                                    options={typeOptions}
                                    value={typeOptions.filter(option => option.value === (tempFilters.type || ''))}
                                    onChange={(option) => handleFilterChange('type', option?.value ? (option.value as 'mikrotik' | 'other') : undefined)}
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

                            {/* Vessel ID Filter */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Vessel ID
                                </label>
                                <Input
                                    type="number"
                                    placeholder="Search by vessel ID..."
                                    value={tempFilters.vessel_id || ''}
                                    onChange={(e) => handleFilterChange('vessel_id', e.target.value ? Number(e.target.value) : undefined)}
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