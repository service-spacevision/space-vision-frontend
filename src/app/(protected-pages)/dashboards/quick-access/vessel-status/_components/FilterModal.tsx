'use client'

import { useState, useEffect } from 'react'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { DatePicker } from '@/components/ui/DatePicker'
import Dialog from '@/components/ui/Dialog'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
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

const vesselOptions = [
    { value: 'all-vessels', label: 'All Vessels' },
    { value: 'tug-master', label: 'Tug Master' },
    { value: 'alfred-n', label: 'Alfred N' },
    { value: 'prajyot', label: 'Prajyot' },
    { value: 'tasiilaq', label: 'Tasiilaq' },
    { value: 'enninberg', label: 'ENNINBERG' },
    { value: 'killutaq', label: 'Killutaq' },
    { value: 'polarstjornan', label: 'polarstjornan' },
    { value: 'gadus', label: 'Gadus' }
]

const groupOptions = [
    { value: 'all-groups', label: 'All Groups' },
    { value: 'group-a', label: 'Group A' },
    { value: 'group-b', label: 'Group B' },
    { value: 'group-c', label: 'Group C' }
]

export default function FilterModal({ 
    isOpen, 
    onClose, 
    onFiltersChange, 
    initialFilters = {
        dateRange: 'today',
        vessel: 'all-vessels',
        group: 'all-groups',
        startDate: null,
        endDate: null
    }
}: FilterModalProps) {
    const { setFilters } = useVesselStatusStore()
    const [filters, setLocalFilters] = useState<FilterOptions>(initialFilters)

    // Reset local filters when modal opens
    useEffect(() => {
        if (isOpen) {
            // Ensure dates are properly set when modal opens
            setLocalFilters({
                ...initialFilters,
                // Make sure startDate and endDate are Date objects or null
                startDate: initialFilters.startDate instanceof Date ? initialFilters.startDate : null,
                endDate: initialFilters.endDate instanceof Date ? initialFilters.endDate : null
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
            } : {})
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
            vessel: 'all-vessels',
            group: 'all-groups',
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
                            Filter by Vessel:
                        </label>
                        <Select
                            instanceId="modal-vessel-select"
                            value={vesselOptions.find(option => option.value === filters.vessel)}
                            onChange={(selectedOption) => 
                                handleFilterChange('vessel', selectedOption?.value || 'all-vessels')
                            }
                            options={vesselOptions}
                            placeholder="Select vessel"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Filter by Group:
                        </label>
                        <Select
                            instanceId="modal-group-select"
                            value={groupOptions.find(option => option.value === filters.group)}
                            onChange={(selectedOption) => 
                                handleFilterChange('group', selectedOption?.value || 'all-groups')
                            }
                            options={groupOptions}
                            placeholder="Select group"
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
