'use client'

import Select from '@/components/ui/Select'
import type { Period } from '../types'
import { TbChartBar, TbCalendar } from 'react-icons/tb'

type AnalyticHeaderProps = {
    selectedPeriod: Period
    onSelectedPeriodChange: (value: Period) => void
}

export const options: { value: Period; label: string }[] = [
    { value: 'thisMonth', label: 'Monthly' },
    { value: 'thisWeek', label: 'Weekly' },
    { value: 'thisYear', label: 'Annually' },
]

const AnalyticHeader = ({
    selectedPeriod,
    onSelectedPeriodChange,
}: AnalyticHeaderProps) => {
    return (
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
            <div className="flex items-start gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/30">
                    <TbChartBar className="text-white text-2xl" />
                </div>
                <div>
                    <h3 className="mb-1 font-bold text-gray-900 dark:text-gray-100">Analytics Overview</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Explore metrics to understand trends and drive insights
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800/50 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700">
                <TbCalendar className="text-gray-500 text-lg" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Period:</span>
                <Select
                    instanceId="period"
                    className="w-[140px]"
                    size="sm"
                    placeholder="Select period"
                    value={options.filter(
                        (option) => option.value === selectedPeriod,
                    )}
                    options={options}
                    isSearchable={false}
                    onChange={(option) => {
                        if (option?.value) {
                            onSelectedPeriodChange(option?.value)
                        }
                    }}
                />
            </div>
        </div>
    )
}

export default AnalyticHeader
