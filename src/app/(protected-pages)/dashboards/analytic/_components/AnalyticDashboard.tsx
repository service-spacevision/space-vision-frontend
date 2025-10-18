'use client'

import { useState } from 'react'
import AnalyticHeader from './AnalyticHeader'
import Metrics from './Metrics'
import VesselAnalytic from './AnalyticChart'
import TopOrganizations from './TopChannel'
import TopVessels from './TopPerformingPages'
import Loading from '@/components/shared/Loading'
import { useAnalytics } from '../_api/useAnalytic'
import type { Period } from '../types'






const AnalyticDashboard = () => {
    const [selectedPeriod, setSelectedPeriod] = useState<Period>('thisMonth')
    
    // Fetch analytics data using the hook
    const { data: response, isLoading, isError, error } = useAnalytics()

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loading loading={true} />
            </div>
        )
    }

    if (isError) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <h3 className="text-red-600 mb-2">Error Loading Analytics</h3>
                    <p className="text-gray-600">
                        {error instanceof Error ? error.message : 'Failed to load analytics data'}
                    </p>
                </div>
            </div>
        )
    }

    if (!response?.success || !response?.data) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <h3 className="text-gray-600 mb-2">No Data Available</h3>
                    <p className="text-gray-500">Analytics data is not available at the moment.</p>
                </div>
            </div>
        )
    }

    const data = response.data

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            <AnalyticHeader
                selectedPeriod={selectedPeriod}
                onSelectedPeriodChange={setSelectedPeriod}
            />
            <div className="flex flex-col 2xl:grid grid-cols-4 gap-6">
                <div className="col-span-4 2xl:col-span-3">
                    <VesselAnalytic data={data[selectedPeriod].vesselAnalytic} />
                </div>
                <div className="2xl:col-span-1">
                    <Metrics data={data[selectedPeriod].metrics} />
                </div>
            </div>
            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-6 xl:col-span-6">
                    <TopVessels data={data[selectedPeriod].topVessels} />
                </div>
                <div className="col-span-12 xl:col-span-6">
                    <TopOrganizations data={data[selectedPeriod].topOrganizations} />
                </div>
            </div>
        </div>
    )
}

export default AnalyticDashboard
