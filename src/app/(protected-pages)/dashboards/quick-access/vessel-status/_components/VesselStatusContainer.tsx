'use client'

import { useState } from 'react'
import FilterSidebar from './FilterSidebar'
import UsageSummaryTable from './UsageSummaryTable'
import UsageStats from './UsageStats'
import type { FilterOptions, VesselData } from '../types'
import { generateMockVesselData } from '../utils'

export default function VesselStatusContainer() {
    const [loading, setLoading] = useState(false)
    const [vesselData, setVesselData] = useState<VesselData[]>(generateMockVesselData())

    const handleFiltersChange = async (filters: FilterOptions) => {
        setLoading(true)
        try {
            // Here you would typically make an API call
            // For now, we'll simulate a delay and use mock data
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            console.log('Filters applied:', filters)
            // For demo purposes, we'll use the mock data
            const mockData = generateMockVesselData()
            setVesselData(mockData)
        } catch (error) {
            console.error('Error fetching vessel data:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
            {/* Filter Sidebar */}
            <div className="lg:col-span-1">
                <FilterSidebar onFiltersChange={handleFiltersChange} />
            </div>
            
            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-6">
                {/* Usage Statistics */}
                <UsageStats data={vesselData} />
                
                {/* Usage Summary Table */}
                <UsageSummaryTable data={vesselData} loading={loading} />
            </div>
        </div>
    )
}
