'use client'

import { useState, useMemo } from 'react'
import Card from '@/components/ui/Card'
import { TelephonyFilters } from './types'
import { mockTelephonyData, filterTelephonyData } from './utils'
import TelephonyTable from './_components/TelephonyTable'
import TelephonyTableFilter from './_components/TelephonyTableFilter'
import TelephonySearch from './_components/TelephonySearch'

const defaultFilters: TelephonyFilters = {
    search: '',
    status: 'all',
    dateRange: [null, null],
    channelType: 'all',
}

export default function TelephonyPage() {
    const [filters, setFilters] = useState<TelephonyFilters>(defaultFilters)
    const [loading] = useState(false)

    const filteredData = useMemo(() => {
        return filterTelephonyData(mockTelephonyData, filters)
    }, [filters])

    const handleFiltersChange = (newFilters: TelephonyFilters) => {
        setFilters(newFilters)
    }

    const handleSearchChange = (search: string) => {
        setFilters(prev => ({ ...prev, search }))
    }

    const handleResetFilters = () => {
        setFilters(defaultFilters)
    }

    const stats = useMemo(() => {
        const total = mockTelephonyData.length
        const active = mockTelephonyData.filter(item => !item.blocked && !item.terminated).length
        const blocked = mockTelephonyData.filter(item => item.blocked).length
        const terminated = mockTelephonyData.filter(item => item.terminated).length
        const filtered = filteredData.length

        return { total, active, blocked, terminated, filtered }
    }, [filteredData])

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Telephony DIDs</h1>
                    <p className="text-sm text-gray-600 mt-1">
                        Manage your DIDWW telephony direct inward dialing numbers
                    </p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600">Total DIDs</p>
                            <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <div className="w-5 h-5 bg-blue-600 rounded"></div>
                        </div>
                    </div>
                </Card>

                <Card className="p-4">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600">Active</p>
                            <p className="text-2xl font-bold text-emerald-600">{stats.active}</p>
                        </div>
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <div className="w-5 h-5 bg-emerald-600 rounded-full"></div>
                        </div>
                    </div>
                </Card>

                <Card className="p-4">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600">Blocked</p>
                            <p className="text-2xl font-bold text-amber-600">{stats.blocked}</p>
                        </div>
                        <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                            <div className="w-5 h-5 bg-amber-600 rounded-sm"></div>
                        </div>
                    </div>
                </Card>

                <Card className="p-4">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-600">Terminated</p>
                            <p className="text-2xl font-bold text-red-600">{stats.terminated}</p>
                        </div>
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                            <div className="w-5 h-5 bg-red-600 rounded-full border-2 border-red-300"></div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Table Section */}
            <Card className="p-6">
                {/* Search and Filter Controls */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
                    <div className="flex-1 max-w-md">
                        <TelephonySearch
                            value={filters.search}
                            onChange={handleSearchChange}
                        />
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <div className="text-sm text-gray-600">
                            Showing {stats.filtered} of {stats.total} DIDs
                        </div>
                        <TelephonyTableFilter
                            filters={filters}
                            onFiltersChange={handleFiltersChange}
                            onReset={handleResetFilters}
                        />
                    </div>
                </div>

                {/* Table */}
                <TelephonyTable
                    data={filteredData}
                    loading={loading}
                />
            </Card>
        </div>
    )
}
