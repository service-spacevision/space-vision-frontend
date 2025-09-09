'use client'

import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Loading from '@/components/shared/Loading'
import Pagination from '@/components/ui/Pagination'
import Select from '@/components/ui/Select'
import { COLORS } from '@/constants/chart.constant'
import { useVesselStatusStore } from '@/store/vesselStatusStore'
import { useStarlinkKitData } from '@/hooks/api'
import { formatDateForAPI } from '../utils'
import isEmpty from 'lodash/isEmpty'
import dynamic from 'next/dynamic'

type ChartLegendProps = {
    label: string
    value: number
    color?: string
    showBadge?: boolean
}

type PageSizeOption = {
    value: number
    label: string
}

const pageSizeOptions: PageSizeOption[] = [
    { value: 10, label: '10 / page' },
    { value: 20, label: '20 / page' },
    { value: 30, label: '30 / page' },
    { value: 50, label: '50 / page' },
    { value: 100, label: '100 / page' },
]

const Chart = dynamic(() => import('@/components/shared/Chart'), {
    ssr: false,
    loading: () => (
        <div className="h-[300px] flex items-center justify-center">
            <Loading loading />
        </div>
    ),
})

const ChartLegend = ({ label, value, color, showBadge = true }: ChartLegendProps) => (
    <div className="flex gap-2">
        {showBadge && (
            <Badge className="mt-2.5" style={{ backgroundColor: color }} />
        )}
        <div>
            <h5 className="font-bold">{value}</h5>
            <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
        </div>
    </div>
)

const UsageChart = () => {
    const { filters, updateFilter } = useVesselStatusStore()
    
    // Build API parameters from filters (same logic as VesselStatusContainer)
    const buildApiParams = () => {
        const params: Record<string, string | number> = {
            currentPage: filters.page || 1,
            pageSize: filters.pageSize || 10
        }

        // Handle date range
        if (filters.dateRange === 'custom' && filters.startDate && filters.endDate) {
            const startDate = formatDateForAPI(filters.startDate)
            const endDate = formatDateForAPI(filters.endDate)
            
            if (startDate && endDate) {
                params.startDate = startDate
                params.endDate = endDate
            }
        } else {
            // For all predefined ranges, calculate dates and send explicit start/end dates
            const today = new Date()
            let startDate: Date
            let endDate: Date

            switch (filters.dateRange) {
                case 'today':
                    // Today: same date for start and end
                    startDate = new Date(today)
                    endDate = new Date(today)
                    break
                case 'last-7-days':
                    // Last 7 days: 7 days ago to today
                    startDate = new Date(today)
                    startDate.setDate(today.getDate() - 6) // Include today as the 7th day
                    endDate = new Date(today)
                    break
                case 'this-month':
                    // This month: 1st day of current month to last day of current month
                    // new Date(year, month + 1, 0) automatically gets the last day of the current month
                    // This works for months with 28, 29, 30, or 31 days
                    startDate = new Date(today.getFullYear(), today.getMonth(), 1)
                    endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0) // Last day of current month
                    break
                default:
                    // Default to today if no valid range
                    startDate = new Date(today)
                    endDate = new Date(today)
            }

            const formattedStartDate = formatDateForAPI(startDate)
            const formattedEndDate = formatDateForAPI(endDate)
            
            if (formattedStartDate && formattedEndDate) {
                params.startDate = formattedStartDate
                params.endDate = formattedEndDate
            }
        }

        // Handle vessel filter - only add if it's a real vessel ID (not placeholder values)
        if (filters.vessel && 
            filters.vessel !== 'all-vessels' && 
            filters.vessel !== 'choose-vessel' && 
            filters.vessel !== 'no-vessels') {
            params.vesselName = filters.vessel
        }

        // Handle group filter - only add if it's a real group ID (not placeholder values)
        if (filters.group && 
            filters.group !== 'all-groups' && 
            filters.group !== 'choose-group') {
            params.group = filters.group
        }

        return params
    }

    const apiParams = buildApiParams()
    
    // Fetch real kit data
    const { data: kitDataResponse, isLoading, error } = useStarlinkKitData(apiParams)

    // Handle pagination change
    const handlePaginationChange = (page: number) => {
        updateFilter('page', page)
    }

    // Handle page size change
    const handlePageSizeChange = (selectedOption: PageSizeOption | null) => {
        if (selectedOption) {
            updateFilter('pageSize', selectedOption.value)
            updateFilter('page', 1) // Reset to first page when changing page size
        }
    }

    // Handle loading state
    if (isLoading) {
        return (
            <Card className="p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[...Array(2)].map((_, idx) => (
                            <div key={idx} className="h-[400px] bg-gray-300 rounded"></div>
                        ))}
                    </div>
                </div>
            </Card>
        )
    }

    // Handle error state
    if (error) {
        return (
            <Card className="p-6">
                <div className="text-center py-8">
                    <div className="text-red-600 dark:text-red-400 mb-2">
                        Error loading chart data
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                        Please try again or contact support if the problem persists.
                    </p>
                </div>
            </Card>
        )
    }

    // Handle empty data
    const kitData = kitDataResponse?.data || []
    const totalItems = kitDataResponse?.pagination?.total || 0
    const currentPage = filters.page || 1
    const pageSize = filters.pageSize || 10
    
    if (isEmpty(kitData)) {
        return (
            <Card className="p-6">
                <div className="space-y-6">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Starlink Usage Charts
                        </h2>
                        <h3 className="text-base font-medium text-gray-700 dark:text-gray-300">
                            Visual Usage Analytics by Vessel
                        </h3>
                    </div>
                    <div className="text-center py-8">
                        <div className="text-gray-600 dark:text-gray-400 mb-2">
                            No chart data available
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-500">
                            Try adjusting your filters to see data
                        </p>
                    </div>
                </div>
            </Card>
        )
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                {/* Header */}
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        Starlink Usage Charts
                    </h2>
                    <h3 className="text-base font-medium text-gray-700 dark:text-gray-300">
                        Visual Usage Analytics by Vessel
                    </h3>
                </div>

                {/* Chart Grid */}
                <div className="grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 gap-6">{kitData.map((vessel) => {
                    // Transform API data to chart format
                    const prioritySeries = vessel.series.find(s => s.name === 'mobile_priority_gb')
                    const standardSeries = vessel.series.find(s => s.name === 'standard_gb')

                    const chartSeries = [
                        {
                            name: 'Priority GB',
                            data: prioritySeries?.data || []
                        },
                        {
                            name: 'Standard GB', 
                            data: standardSeries?.data || []
                        }
                    ]

                    return (
                        <div key={vessel.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                            <div className="flex sm:flex-row flex-col md:items-center justify-between mb-6 gap-4">
                                <div>
                                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                        {vessel.vessel_name}
                                    </h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        {vessel.vesselkit_number}
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <ChartLegend
                                        showBadge={false}
                                        label="Total Usage (GB)"
                                        value={Math.round((vessel.totalPriorityGB + vessel.totalStandardGB) * 100) / 100}
                                    />
                                </div>
                                <div className="flex gap-x-6">
                                    <ChartLegend
                                        color={COLORS[0]}
                                        label="Priority GB"
                                        value={Math.round(vessel.totalPriorityGB * 100) / 100}
                                    />
                                    <ChartLegend
                                        color={COLORS[1]}
                                        label="Standard GB"
                                        value={Math.round(vessel.totalStandardGB * 100) / 100}
                                    />
                                </div>
                            </div>
                            
                            {vessel.range.length > 0 && chartSeries[0].data.length > 0 ? (
                                <Chart
                                    series={chartSeries}
                                    xAxis={vessel.range}
                                    type="bar"
                                    customOptions={{
                                        colors: [COLORS[0], COLORS[1]],
                                        legend: { show: false },
                                        plotOptions: {
                                            bar: {
                                                columnWidth: '15px',
                                                borderRadius: 4,
                                                borderRadiusApplication: 'end',
                                                isFunnel3d: true,
                                            },
                                        },
                                    }}
                                />
                            ) : (
                                <div className="h-[200px] flex items-center justify-center text-gray-500 dark:text-gray-400">
                                    No chart data available for this time period
                                </div>
                            )}
                        </div>
                    )
                })}</div>
                
                {/* Pagination and Page Size Controls */}
                {totalItems > 0 && (
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-4">
                            {totalItems > pageSize ? (
                                <>
                                    <Pagination
                                        pageSize={pageSize}
                                        currentPage={currentPage}
                                        total={totalItems}
                                        onChange={handlePaginationChange}
                                        displayTotal
                                    />
                                    {isLoading && (
                                        <div className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
                                            <div className="animate-spin w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"></div>
                                            Loading...
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    Showing {kitData.length} of {totalItems} vessels
                                </div>
                            )}
                        </div>
                        <div style={{ minWidth: 230 }}>
                            <Select<PageSizeOption>
                                size="sm"
                                isSearchable={false}
                                isDisabled={isLoading}
                                value={pageSizeOptions.filter(
                                    (option) => option.value === pageSize,
                                )}
                                options={pageSizeOptions}
                                onChange={handlePageSizeChange}
                            />
                        </div>
                    </div>
                )}
            </div>
        </Card>
    )
}

export default UsageChart
