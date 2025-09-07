'use client'

import { useEffect, useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { HiOutlinePlus, HiOutlineFilter } from 'react-icons/hi'
import { useVesselOverviewStore } from '../_store/vesselOverviewStore'
import { filterVessels, paginateVessels } from '../utils'
import VesselTable from './VesselTable'
import AddVesselModal from './AddVesselModal'
import FilterSidebar from './FilterSidebar'
import type { Vessel } from '../types'

// Mock data - in real app, this would come from API
const mockVessels: Vessel[] = [
    {
        id: '1',
        vesselName: 'Al Mabrouk I',
        kitpNumber: 'KIT001ABC',
        subscriptionPlan: 'Premium Plan',
        group: 'al-mabrouk',
        status: 'active',
        location: 'Mediterranean Sea',
        lastActivity: '2024-12-07T10:30:00Z',
        totalUsage: 750,
        createdAt: '2024-01-15T08:00:00Z',
        updatedAt: '2024-12-07T10:30:00Z',
    },
    {
        id: '2',
        vesselName: 'Al Mabrouk II',
        kitpNumber: 'KIT002DEF',
        subscriptionPlan: 'Standard Plan',
        group: 'al-mabrouk',
        status: 'active',
        location: 'Red Sea',
        lastActivity: '2024-12-06T14:15:00Z',
        totalUsage: 420,
        createdAt: '2024-02-20T09:00:00Z',
        updatedAt: '2024-12-06T14:15:00Z',
    },
    {
        id: '3',
        vesselName: 'Mediterranean Star',
        kitpNumber: 'KIT003GHI',
        subscriptionPlan: 'Unlimited Plan',
        group: 'mediterranean-fleet',
        status: 'maintenance',
        location: 'Port of Valencia',
        lastActivity: '2024-12-05T16:45:00Z',
        totalUsage: 1200,
        createdAt: '2024-03-10T07:30:00Z',
        updatedAt: '2024-12-05T16:45:00Z',
    },
    {
        id: '4',
        vesselName: 'Atlantic Explorer',
        kitpNumber: 'KIT004JKL',
        subscriptionPlan: 'Basic Plan',
        group: 'atlantic-group',
        status: 'inactive',
        location: 'Port of Lisbon',
        lastActivity: '2024-11-28T12:00:00Z',
        totalUsage: 85,
        createdAt: '2024-04-05T10:00:00Z',
        updatedAt: '2024-11-28T12:00:00Z',
    },
    {
        id: '5',
        vesselName: 'Pacific Voyager',
        kitpNumber: 'KIT005MNO',
        subscriptionPlan: 'Premium Plan',
        group: 'pacific-vessels',
        status: 'active',
        location: 'Pacific Ocean',
        lastActivity: '2024-12-07T08:20:00Z',
        totalUsage: 980,
        createdAt: '2024-05-12T11:15:00Z',
        updatedAt: '2024-12-07T08:20:00Z',
    },
]

export default function VesselOverviewContainer() {
    const {
        vessels,
        isLoading,
        isAddModalOpen,
        isFilterSidebarOpen,
        filters,
        setVessels,
        setLoading,
        setFilters,
        updateFilter,
        resetFilters,
        openAddModal,
        closeAddModal,
        openFilterSidebar,
        closeFilterSidebar,
        addVessel,
        deleteVessel,
    } = useVesselOverviewStore()

    // Initialize with mock data (in real app, this would be API call)
    useEffect(() => {
        setLoading(true)
        setTimeout(() => {
            setVessels(mockVessels)
            setLoading(false)
        }, 1000)
    }, [setVessels, setLoading])

    // Filter vessels based on current filters
    const filteredVessels = useMemo(() => {
        return filterVessels(vessels, filters)
    }, [vessels, filters])

    // Paginate filtered vessels
    const paginatedVessels = useMemo(() => {
        return paginateVessels(filteredVessels, filters.page, filters.pageSize)
    }, [filteredVessels, filters.page, filters.pageSize])

    const handlePaginationChange = (page: number, pageSize: number) => {
        updateFilter('page', page)
        updateFilter('pageSize', pageSize)
    }

    const handleSearchChange = (search: string) => {
        updateFilter('search', search)
    }

    const handleEditVessel = (vessel: Vessel) => {
        // In real app, this would open edit modal
        console.log('Edit vessel:', vessel)
    }

    const handleDeleteVessel = (vessel: Vessel) => {
        // In real app, this would show confirmation dialog
        if (window.confirm(`Are you sure you want to delete "${vessel.vesselName}"?`)) {
            deleteVessel(vessel.id)
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        Vessel Overview
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        Manage your fleet vessels, subscriptions, and monitor status
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        size="sm"
                        variant="default"
                        icon={<HiOutlineFilter />}
                        onClick={openFilterSidebar}
                        className={isFilterSidebarOpen ? 'bg-primary/10 text-primary' : ''}
                    >
                        Filters
                    </Button>
                    <Button
                        size="sm"
                        variant="solid"
                        icon={<HiOutlinePlus />}
                        onClick={openAddModal}
                    >
                        Add Vessel
                    </Button>
                </div>
            </div>

            {/* Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar - Filters */}
                {isFilterSidebarOpen && (
                    <div className="lg:col-span-1">
                        <FilterSidebar
                            filters={filters}
                            onFiltersChange={setFilters}
                            onResetFilters={resetFilters}
                        />
                    </div>
                )}

                {/* Main Content - Table */}
                <div className={isFilterSidebarOpen ? 'lg:col-span-3' : 'lg:col-span-4'}>
                    <VesselTable
                        vessels={paginatedVessels}
                        loading={isLoading}
                        onPaginationChange={handlePaginationChange}
                        onEdit={handleEditVessel}
                        onDelete={handleDeleteVessel}
                        totalItems={filteredVessels.length}
                        currentPage={filters.page}
                        pageSize={filters.pageSize}
                        searchQuery={filters.search}
                        onSearchChange={handleSearchChange}
                    />
                </div>
            </div>

            {/* Modals */}
            <AddVesselModal
                isOpen={isAddModalOpen}
                onClose={closeAddModal}
                onSubmit={addVessel}
                loading={isLoading}
            />

            {/* Mobile Filter Overlay */}
            {isFilterSidebarOpen && (
                <div 
                    className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={closeFilterSidebar}
                />
            )}
        </div>
    )
}
