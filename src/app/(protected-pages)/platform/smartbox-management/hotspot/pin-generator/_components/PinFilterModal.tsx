'use client'

import { useState, useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { Badge } from '@/components/ui/Badge'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineFilter, HiOutlineRefresh } from 'react-icons/hi'
import type { GetPinsParams } from '../types'
import { useMikrotikVessels } from '../_api/usePins'
import { useAllVessels } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'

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

type VesselOption = {
    value: string
    label: string
    vesselName?: string
}

const typeOptions: TypeOption[] = [
    { value: '', label: 'All Types' },
    { value: 'crew', label: 'Crew' },
    { value: 'system', label: 'System' }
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

    // API hooks for vessel data
    const {
        data: vesselsData,
        isLoading: loadingVessels
    } = useAllVessels()

    const {
        data: mikrotikVesselsData,
        isLoading: loadingMikrotikVessels
    } = useMikrotikVessels()

    // Update temp filters when modal opens or filters prop changes
    useEffect(() => {
        if (isOpen) {
            setTempFilters(filters)
        }
    }, [isOpen, filters])

    // Memoized vessel options based on selected type filter
    const vesselsOptions = useMemo(() => {
        const defaultOptions: VesselOption[] = [{ value: '', label: 'All Vessels' }]

        // If no type is selected or type is 'crew', show mikrotik vessels
        if (!tempFilters.type || tempFilters.access_type === 'crew') {
            if (!mikrotikVesselsData?.success || !mikrotikVesselsData?.data) {
                return defaultOptions
            }

            return [
                ...defaultOptions,
                ...mikrotikVesselsData.data.map(vessel => ({
                    value: vessel.id.toString(),
                    label: vessel.routerIp 
                        ? `${vessel.vesselName} (${vessel.routerIp})`
                        : vessel.vesselName,
                    vesselName: vessel.vesselName
                }))
            ]
        } else if (tempFilters.access_type === 'system') {
            // For system type, show all vessels
            if (!vesselsData?.success || !vesselsData?.data) {
                return defaultOptions
            }

            return [
                ...defaultOptions,
                ...vesselsData.data.map(vessel => {
                    let label = vessel.name
                    
                    if (vessel.vesselsKitNumber) {
                        label += ` (${vessel.vesselsKitNumber})`
                    }
                    
                    if (vessel.groupName) {
                        label += ` - ${vessel.groupName}`
                    }
                    
                    return {
                        value: vessel.id.toString(),
                        label,
                        vesselName: vessel.name
                    }
                })
            ]
        }

        return defaultOptions
    }, [tempFilters.access_type, tempFilters.type, vesselsData, mikrotikVesselsData])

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
            // (tempFilters.generated_by && tempFilters.generated_by !== '') ||
            (tempFilters.vessel_id !== undefined && tempFilters.vessel_id !== null)
    }

    const getActiveFilterCount = () => {
        let count = 0
        if (tempFilters.type !== undefined) count++
        if (tempFilters.vessel_name && tempFilters.vessel_name !== '') count++
        if (tempFilters.username && tempFilters.username !== '') count++
        // if (tempFilters.generated_by && tempFilters.generated_by !== '') count++
        if (tempFilters.vessel_id !== undefined && tempFilters.vessel_id !== null) count++
        return count
    }

    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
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
                            
                            {/* Search by Vessel - Changed to Select */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Vessel Name
                                </label>
                                <Select<VesselOption>
                                    options={vesselsOptions}
                                    value={vesselsOptions.find(option => option.value === (tempFilters.vessel_id?.toString() || ''))}
                                    onChange={(option) => {
                                        if (option?.value) {
                                            // If "All Vessels" is selected (empty string), clear the filter
                                            if (option.value === '') {
                                                handleFilterChange('vessel_id', undefined)
                                                handleFilterChange('vessel_name', '')
                                            } else {
                                                handleFilterChange('vessel_id', Number(option.value))
                                                handleFilterChange('vessel_name', option.vesselName || '')
                                            }
                                        } else {
                                            handleFilterChange('vessel_id', undefined)
                                            handleFilterChange('vessel_name', '')
                                        }
                                    }}
                                    placeholder={loadingMikrotikVessels || loadingVessels ? "Loading vessels..." : "Select vessel"}
                                    isDisabled={loadingMikrotikVessels || loadingVessels}
                                    isSearchable={true}
                                    menuPosition="fixed"
                                    menuPlacement="auto"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                                    styles={{
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                        menu: (base) => ({ ...base, zIndex: 9999 })
                                    }}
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
                            {/* <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Generated By
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Search by generated by..."
                                    value={tempFilters.generated_by || ''}
                                    onChange={(e) => handleFilterChange('generated_by', e.target.value)}
                                />
                            </div> */}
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
                                    value={typeOptions.filter(option => option.value === (tempFilters.access_type || ''))}
                                    onChange={(option) => handleFilterChange('access_type', option?.value ? (option.value as 'crew' | 'system') : undefined)}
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

                            {/* Additional filters can be added here */}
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