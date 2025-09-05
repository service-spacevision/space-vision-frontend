'use client'

import { useState, useEffect } from 'react'
import FilterModal from './FilterModal'
import UsageSummaryTable from './UsageSummaryTable'
import UsageChart from './UsageChart'
import UsageStats from './UsageStats'
import Segment from '@/components/ui/Segment'
import { Button } from '@/components/ui/Button'
import { HiOutlineFilter } from 'react-icons/hi'
import type { FilterOptions, VesselData } from '../types'
import { generateMockVesselData } from '../utils'

export default function VesselStatusContainer() {
    const [loading, setLoading] = useState(false)
    const [vesselData, setVesselData] = useState<VesselData[]>([])
    const [isClient, setIsClient] = useState(false)
    const [pageSize, setPageSize] = useState(10)
    const [totalItems, setTotalItems] = useState(0)
    const [viewMode, setViewMode] = useState<'table' | 'chart'>('table')
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
    const [currentFilters, setCurrentFilters] = useState<FilterOptions>({
        dateRange: 'today',
        vessel: 'all-vessels',
        group: 'all-groups'
    })

    // Initialize data on client side to prevent hydration mismatch
    useEffect(() => {
        setIsClient(true)
        setVesselData(generateMockVesselData())
    }, [])

    const handleFiltersChange = async (filters: FilterOptions) => {
        setLoading(true)
        setCurrentFilters(filters)
        try {
            // Here you would typically make an API call
            // For now, we'll simulate a delay and use mock data
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            console.log('Filters applied:', filters)
            // For demo purposes, we'll use the mock data
            const mockData = generateMockVesselData()
            setVesselData(mockData)
            
            // Set total items to 0 for local pagination (since we're using mock data)
            setTotalItems(0)
        } catch (error) {
            console.error('Error fetching vessel data:', error)
        } finally {
            setLoading(false)
        }
    }

    const handlePaginationChange = async (page: number, newPageSize: number) => {
        if (newPageSize !== pageSize) {
            setPageSize(newPageSize)
        }
        
        // If you have external pagination, you would make an API call here
        // For now, we're using local pagination with mock data
        console.log('Pagination changed:', { page, pageSize: newPageSize })
    }

    // Show loading state until client-side hydration is complete
    if (!isClient) {
        return (
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="p-4 border rounded-lg animate-pulse">
                            <div className="h-4 bg-gray-200 rounded mb-2"></div>
                            <div className="h-8 bg-gray-200 rounded"></div>
                        </div>
                    ))}
                </div>
                <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Usage Statistics */}
            <UsageStats data={vesselData} />
            
            {/* View Toggle and Filter Controls */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Usage Data Visualization
                    </h2>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="default"
                            size="sm"
                            icon={<HiOutlineFilter />}
                            onClick={() => setIsFilterModalOpen(true)}
                        >
                            Filters
                        </Button>
                        <Segment
                            value={viewMode}
                            size="sm"
                            onChange={(val) => setViewMode(val as 'table' | 'chart')}
                        >
                            <Segment.Item value="table">Table View</Segment.Item>
                            <Segment.Item value="chart">Chart View</Segment.Item>
                        </Segment>
                    </div>
                </div>

                {/* Conditional Content Rendering */}
                {viewMode === 'table' ? (
                    <UsageSummaryTable 
                        data={vesselData} 
                        loading={loading}
                        onPaginationChange={handlePaginationChange}
                        totalItems={totalItems}
                    />
                ) : (
                    <UsageChart 
                        data={[]} // Chart generates its own time-series data
                        loading={loading}
                    />
                )}
            </div>

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                onFiltersChange={handleFiltersChange}
                initialFilters={currentFilters}
            />
        </div>
    )
}


/**
 * New Design - Modal-based Filters
┌─────────────────────────────────────────────────────────────┐
│  Usage Statistics                                           │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐     
│  [Filters Button] | Table View / Chart View Toggle         │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  Usage Summary Table / Chart View                      ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘

Filter Modal:
┌─────────────────────────────────────┐
│  Filter Options                 [x] │
│  ┌─────────────────────────────────┐ │
│  │  Date Range: [Dropdown]       │ │
│  │  Vessel: [Dropdown]           │ │
│  │  Group: [Dropdown]            │ │
│  └─────────────────────────────────┘ │
│  [Reset] [Cancel] [Apply Filters]   │
└─────────────────────────────────────┘
 */