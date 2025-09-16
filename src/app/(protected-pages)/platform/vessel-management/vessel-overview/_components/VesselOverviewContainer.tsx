'use client'

import { useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { HiOutlinePlus, HiOutlineFilter } from 'react-icons/hi'

import { useVesselOverviewStore } from '../_store/vesselOverviewStore'
import { useVessels, useCreateVessel, useUpdateVessel, useDeleteVessel } from '../_api/useVessels'
import VesselTable from './VesselTable'
import AddVesselModal from './AddVesselModal'
import EditVesselModal from './EditVesselModal'
import FilterModal from './FilterModal'
import type { Vessel, GetVesselsParams, AddVesselFormData, UpdateVesselFormData, VesselFilterOptions } from '../types'

export default function VesselOverviewContainer() {
    const {
        isAddModalOpen,
        isEditModalOpen,
        isFilterModalOpen,
        selectedVessel,
        filters,
        setFilters,
        updateFilter,
        resetFilters,
        openAddModal,
        closeAddModal,
        openEditModal,
        closeEditModal,
        openFilterModal,
        closeFilterModal,
    } = useVesselOverviewStore()

    // Prepare API params from filters
    const apiParams: GetVesselsParams = useMemo(() => ({
        name: filters.name || undefined,
        vesselsKitNumber: filters.vesselsKitNumber || undefined,
        subscriptionPlan: filters.subscriptionPlan || undefined,
        groupId: filters.groupId || undefined,
        deviceId: filters.deviceId || undefined,
        currentPage: filters.currentPage,
        pageSize: filters.pageSize,
    }), [filters])

    // Fetch vessels from API
    const {
        data: vesselsResponse,
        isLoading
    } = useVessels(apiParams)

    // Mutations
    const createVesselMutation = useCreateVessel()
    const updateVesselMutation = useUpdateVessel()
    const deleteVesselMutation = useDeleteVessel()

    // Extract data from API response
    const vessels = vesselsResponse?.data || []
    const pagination = vesselsResponse?.pagination || {
        currentPage: 1,
        pageSize: 10,
        totalItems: 0,
        totalPages: 0
    }

    const handlePaginationChange = (page: number, pageSize: number) => {
        updateFilter('currentPage', page)
        updateFilter('pageSize', pageSize)
    }

    const handleSearchChange = (search: string) => {
        updateFilter('name', search)
    }

    const handleEditVessel = (vessel: Vessel) => {
        openEditModal(vessel)
    }

    const handleUpdateVessel = async (vesselData: UpdateVesselFormData) => {
        if (!selectedVessel) return
        
        try {
            await updateVesselMutation.mutateAsync({
                id: selectedVessel.id,
                data: {
                    ...vesselData,
                    groupId: Number(vesselData.groupId), // Ensure groupId is a number
                    deviceId: vesselData.deviceId || undefined // Handle empty deviceId
                }
            })
            closeEditModal()
            // Refetch will happen automatically due to query invalidation
        } catch (error) {
            console.error('Failed to update vessel:', error)
            // You might want to show a toast notification here
        }
    }

    const handleDeleteVessel = async (vessel: Vessel) => {
        // Show confirmation dialog
        if (window.confirm(`Are you sure you want to delete "${vessel.name}"?`)) {
            try {
                await deleteVesselMutation.mutateAsync(vessel.id)
                // Refetch will happen automatically due to query invalidation
            } catch (error) {
                console.error('Failed to delete vessel:', error)
                // You might want to show a toast notification here
            }
        }
    }

    const handleFiltersChange = (newFilters: VesselFilterOptions) => {
        setFilters(newFilters)
        closeFilterModal()
    }

    const handleAddVessel = async (vesselData: AddVesselFormData) => {
        try {
            await createVesselMutation.mutateAsync({
                ...vesselData,
                groupId: Number(vesselData.groupId) // Ensure groupId is a number
            })
            closeAddModal()
            // Refetch will happen automatically due to query invalidation
        } catch (error) {
            console.error('Failed to create vessel:', error)
            // You might want to show a toast notification here
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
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
                        variant="default"
                        onClick={openFilterModal}
                        icon={<HiOutlineFilter />}
                        disabled={isLoading}
                    >
                        Filters
                    </Button>
                    <Button
                        variant="solid"
                        onClick={openAddModal}
                        icon={<HiOutlinePlus />}
                        disabled={isLoading}
                    >
                        Add New Vessel
                    </Button>
                </div>
            </div>

            {/* Vessel Table */}
            <VesselTable
                vessels={vessels}
                loading={isLoading}
                totalItems={pagination.totalItems}
                filters={filters}
                onPaginationChange={handlePaginationChange}
                onSearchChange={handleSearchChange}
                onSort={() => {
                    // Client-side sorting only, no API call
                }}
                onEdit={handleEditVessel}
                onDelete={handleDeleteVessel}
            />

            {/* Add Vessel Modal */}
            <AddVesselModal
                isOpen={isAddModalOpen}
                onClose={closeAddModal}
                onSubmit={handleAddVessel}
                loading={createVesselMutation.isPending}
            />

            {/* Edit Vessel Modal */}
            <EditVesselModal
                isOpen={isEditModalOpen}
                onClose={closeEditModal}
                onSubmit={handleUpdateVessel}
                vessel={selectedVessel}
                loading={updateVesselMutation.isPending}
            />

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterModalOpen}
                onClose={closeFilterModal}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onResetFilters={resetFilters}
            />
        </div>
    )
}
