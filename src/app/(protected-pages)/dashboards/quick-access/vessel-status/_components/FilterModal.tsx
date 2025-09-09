'use client'

import { useState, useEffect, useMemo } from 'react'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { DatePicker } from '@/components/ui/DatePicker'
import Dialog from '@/components/ui/Dialog'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
import { useAllVesselGroups } from '@/app/(protected-pages)/platform/vessel-management/group-overview/_api/useGroup'
import { useVesselsByGroup } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'
import type { FilterOptions } from '../types'

interface FilterModalProps {
    isOpen: boolean
    onClose: () => void
    onFiltersChange: (filters: FilterOptions) => void
    initialFilters?: FilterOptions
}

const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'this-month', label: 'This Month' },
    { value: 'custom', label: 'Custom Range' }
]

export default function FilterModal({ 
    isOpen, 
    onClose, 
    onFiltersChange, 
    initialFilters = {
        dateRange: 'today',
        vessel: 'choose-vessel',
        group: 'choose-group',
        startDate: null,
        endDate: null
    }
}: FilterModalProps) {
    const { setFilters } = useVesselStatusStore()
    const [isClient, setIsClient] = useState(false)
    const [filters, setLocalFilters] = useState<FilterOptions>(initialFilters)
    
    // Initialize client state for hydration
    useEffect(() => {
        setIsClient(true)
    }, [])
    
    // Fetch all vessel groups using React Query
    const { 
        data: groupsData, 
        isLoading: loadingGroups
    } = useAllVesselGroups()
    
    // Get selected group ID for fetching vessels
    const selectedGroupId = filters.group !== 'choose-group' ? parseInt(filters.group) : undefined
    
    // Fetch vessels by group using React Query - only when a specific group is selected
    const { 
        data: vesselsData, 
        isLoading: loadingVessels
    } = useVesselsByGroup(selectedGroupId)

    // Memoized group options
    const groupOptions = useMemo(() => {
        const defaultOptions = [{ value: 'choose-group', label: 'Choose Group' }]
        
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
        
        // Add "All Groups" option after specific groups
        options.push({ value: 'all-groups', label: 'All Groups' })
        
        return options
    }, [groupsData])

    // Memoized vessel options
    const vesselOptions = useMemo(() => {
        const defaultOptions = [{ value: 'choose-vessel', label: 'Choose Vessel' }]
        
        // If no specific group is selected, show only default option
        if (!selectedGroupId) {
            return defaultOptions
        }
        
        // If we have vessels data, add them to options
        if (vesselsData?.success && vesselsData?.data) {
            if (vesselsData.data.length === 0) {
                return [{ value: 'no-vessels', label: 'No Vessels Found', isDisabled: true }]
            }
            
            const options = [
                ...defaultOptions,
                ...vesselsData.data.map(vessel => ({
                    value: vessel.id.toString(),
                    label: vessel.name
                }))
            ]
            
            // Add "All Vessels" option after specific vessels if there are any
            options.push({ value: 'all-vessels', label: 'All Vessels' })
            
            return options
        }
        
        // If loading or no data, show default options
        return defaultOptions
    }, [vesselsData, selectedGroupId])

    // Synchronize local filters with initialFilters whenever they change (only after client hydration)
    useEffect(() => {
        if (isClient) {
            // Ensure dates are properly set - handle both Date objects and valid date strings
            const processDate = (date: Date | string | null | undefined): Date | null => {
                if (!date) return null
                if (date instanceof Date && !isNaN(date.getTime())) return date
                if (typeof date === 'string' && date) {
                    const parsedDate = new Date(date)
                    return !isNaN(parsedDate.getTime()) ? parsedDate : null
                }
                return null
            }
            
            setLocalFilters({
                ...initialFilters,
                startDate: processDate(initialFilters.startDate),
                endDate: processDate(initialFilters.endDate)
            })
        }
    }, [initialFilters, isClient])

    // Additional reset when modal opens (for any last-minute updates)
    useEffect(() => {
        if (isOpen) {
            // Use the same robust date processing
            const processDate = (date: Date | string | null | undefined): Date | null => {
                if (!date) return null
                if (date instanceof Date && !isNaN(date.getTime())) return date
                if (typeof date === 'string' && date) {
                    const parsedDate = new Date(date)
                    return !isNaN(parsedDate.getTime()) ? parsedDate : null
                }
                return null
            }
            
            setLocalFilters({
                ...initialFilters,
                startDate: processDate(initialFilters.startDate),
                endDate: processDate(initialFilters.endDate)
            })
        }
    }, [isOpen, initialFilters])

    const handleFilterChange = (key: keyof FilterOptions, value: string | Date | null) => {
        setLocalFilters(prev => ({ 
            ...prev, 
            [key]: value,
            // Reset page to 1 when any filter changes (except page and pageSize)
            ...(key !== 'page' && key !== 'pageSize' ? { page: 1 } : {}),
            // Reset custom dates if switching away from custom
            ...(key === 'dateRange' && value !== 'custom' ? {
                startDate: null,
                endDate: null
            } : {}),
            // Reset vessel selection when group changes
            ...(key === 'group' ? { vessel: 'choose-vessel' } : {})
        }))
    }

    const handleDateRangeChange = (dates: [Date | null, Date | null]) => {
        setLocalFilters(prev => ({
            ...prev,
            startDate: dates[0],
            endDate: dates[1],
            // Reset page to 1 when custom date range changes
            page: 1
        }))
    }

    const handleApplyFilters = () => {
        // Ensure page is set to 1 when applying filters
        const filtersToApply = { ...filters, page: 1 }
        
        // Update the store
        setFilters(filtersToApply)
        // Notify parent component
        onFiltersChange(filtersToApply)
        onClose()
    }

    const handleReset = () => {
        const defaultFilters = {
            dateRange: 'today',
            vessel: 'choose-vessel',
            group: 'choose-group',
            startDate: null,
            endDate: null
        }
        setLocalFilters(defaultFilters)
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={onClose}
            width={500}
        >
            <div className="p-6">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        Filter Options
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Configure your search criteria for Starlink usage data
                    </p>
                </div>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Select Date Range:
                        </label>
                        <Select
                            instanceId="modal-date-range-select"
                            value={dateRangeOptions.find(option => option.value === filters.dateRange)}
                            onChange={(selectedOption) => 
                                handleFilterChange('dateRange', selectedOption?.value || 'today')
                            }
                            options={dateRangeOptions}
                            placeholder="Select date range"
                        />
                    </div>

                    {/* Custom Date Range Picker */}
                    {filters.dateRange === 'custom' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Select Custom Date Range:
                            </label>
                            <DatePicker.DatePickerRange
                                value={[filters.startDate || null, filters.endDate || null]}
                                onChange={handleDateRangeChange}
                                placeholder="Select start and end date"
                                className="w-full"
                                clearable
                                separator=" to "
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Filter by Group:
                        </label>
                        <Select
                            instanceId="modal-group-select"
                            value={groupOptions.find(option => option.value === filters.group)}
                            onChange={(selectedOption) => 
                                handleFilterChange('group', selectedOption?.value || 'choose-group')
                            }
                            options={groupOptions}
                            placeholder={loadingGroups ? "Loading groups..." : "Select group"}
                            isDisabled={loadingGroups}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Filter by Vessel:
                        </label>
                        <Select
                            instanceId="modal-vessel-select"
                            value={vesselOptions.find(option => option.value === filters.vessel)}
                            onChange={(selectedOption) => 
                                handleFilterChange('vessel', selectedOption?.value || 'choose-vessel')
                            }
                            options={vesselOptions}
                            placeholder={
                                !selectedGroupId 
                                    ? "Choose a group first" 
                                    : loadingVessels 
                                        ? "Loading vessels..." 
                                        : vesselsData?.data?.length === 0
                                            ? "No vessels in this group"
                                            : "Choose vessel"
                            }
                            isDisabled={loadingVessels || !selectedGroupId}
                        />
                    </div>

                </div>

                <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-200 dark:border-gray-700">
                    <Button 
                        variant="plain"
                        onClick={handleReset}
                        className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        Reset Filters
                    </Button>
                    <div className="flex gap-3">
                        <Button 
                            variant="default"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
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
