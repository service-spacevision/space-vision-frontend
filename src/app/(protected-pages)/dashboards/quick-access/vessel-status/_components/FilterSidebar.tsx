'use client'

import { useState } from 'react'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import type { FilterOptions } from '../types'

interface FilterSidebarProps {
    onFiltersChange: (filters: FilterOptions) => void
}

const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last-7-days', label: 'Last 7 Days' },
    { value: 'last-30-days', label: 'Last 30 Days' },
    { value: 'this-month', label: 'This Month' },
    { value: 'last-month', label: 'Last Month' }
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

export default function FilterSidebar({ onFiltersChange }: FilterSidebarProps) {
    const [filters, setFilters] = useState<FilterOptions>({
        dateRange: 'today',
        vessel: 'all-vessels',
        group: 'all-groups'
    })

    const handleFilterChange = (key: keyof FilterOptions, value: string) => {
        const updatedFilters = { ...filters, [key]: value }
        setFilters(updatedFilters)
        onFiltersChange(updatedFilters)
    }

    const handleGetUsage = () => {
        // Trigger usage fetch
        onFiltersChange(filters)
    }

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Starlink Daily Usage
                </h2>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Select Date Range:
                        </label>
                        <Select
                            instanceId="date-range-select"
                            value={dateRangeOptions.find(option => option.value === filters.dateRange)}
                            onChange={(selectedOption) => 
                                handleFilterChange('dateRange', selectedOption?.value || 'today')
                            }
                            options={dateRangeOptions}
                            placeholder="Select date range"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Filter by Vessel:
                        </label>
                        <Select
                            instanceId="vessel-select"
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
                            instanceId="group-select"
                            value={groupOptions.find(option => option.value === filters.group)}
                            onChange={(selectedOption) => 
                                handleFilterChange('group', selectedOption?.value || 'all-groups')
                            }
                            options={groupOptions}
                            placeholder="Select group"
                        />
                    </div>

                    <Button 
                        variant="solid" 
                        block 
                        onClick={handleGetUsage}
                        className="mt-6"
                    >
                        Get Usage
                    </Button>
                </div>
            </div>
        </div>
    )
}
