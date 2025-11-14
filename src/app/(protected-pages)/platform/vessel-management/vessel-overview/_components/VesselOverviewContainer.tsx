'use client'

import { useMemo } from 'react'
import { Button } from '@/components/ui/Button'
// import Notification from '@/components/ui/Notification'
// import toast from '@/components/ui/toast'
import { HiOutlinePlus, HiOutlineFilter } from 'react-icons/hi'

import { useVesselOverviewStore } from '../_store/vesselOverviewStore'
import { useVessels, useCreateVessel, useUpdateVessel, useDeleteVessel } from '../_api/useVessels'
import VesselTable from './VesselTable'
import AddVesselModal from './AddVesselModal'
import EditVesselModal from './EditVesselModal'
import FilterModal from './FilterModal'
import DeleteVesselModal from './DeleteVesselModal'
import type { Vessel, GetVesselsParams, AddVesselFormData, UpdateVesselFormData, VesselFilterOptions } from '../types'
import type { OnSortParam } from '@/components/shared/DataTable'
import { useComponentPermission } from '@/hooks/usePermissions'
import { useSystemUser } from '@/hooks/useSystemUser'

export default function VesselOverviewContainer() {
    const {
        isAddModalOpen,
        isEditModalOpen,
        isFilterModalOpen,
        isDeleteModalOpen,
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
        openDeleteModal,
        closeDeleteModal,
    } = useVesselOverviewStore()

    // Check permissions
    const { hasPermission: canCreateVessel, isLoading: createVesselPermissionLoading } = useComponentPermission('comp_platform_vessel_management_vessel_overview_add_vessel')
    
    // Check if user is system user (can toggle vessel active status)
    const isSystemUser = useSystemUser()

    // Prepare API params from filters (excluding sort params - we'll sort locally)
    const apiParams: GetVesselsParams = useMemo(() => ({
        name: filters.name || undefined,
        vesselsKitNumber: filters.vesselsKitNumber || undefined,
        subscriptionPlan: filters.subscriptionPlan || undefined,
        groupId: filters.groupId || undefined,
        deviceId: filters.deviceId || undefined,
        mikrotikFilter: filters.mikrotikFilter || undefined,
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

    // Extract data from API response and apply local sorting
    const vessels = useMemo(() => {
        const rawVessels = vesselsResponse?.data || []
        
        if (!filters.sortBy || !filters.sortOrder) {
            return rawVessels
        }

        const sorted = [...rawVessels].sort((a, b) => {
            const key = filters.sortBy as keyof Vessel
            let aValue = a[key]
            let bValue = b[key]

            // Handle null/undefined values
            if (aValue === null || aValue === undefined) return 1
            if (bValue === null || bValue === undefined) return -1

            // Convert to string for comparison
            if (typeof aValue === 'string') {
                aValue = aValue.toLowerCase()
            }
            if (typeof bValue === 'string') {
                bValue = bValue.toLowerCase()
            }

            // Compare values
            if (aValue < bValue) {
                return filters.sortOrder === 'asc' ? -1 : 1
            }
            if (aValue > bValue) {
                return filters.sortOrder === 'asc' ? 1 : -1
            }
            return 0
        })

        return sorted
    }, [vesselsResponse?.data, filters.sortBy, filters.sortOrder])
    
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

    const handleSort = (sort: OnSortParam) => {
        // Update the filters with sort parameters for local sorting
        if (sort.order === '') {
            // Clear sorting
            updateFilter('sortBy', undefined)
            updateFilter('sortOrder', undefined)
        } else {
            updateFilter('sortBy', sort.key as string)
            updateFilter('sortOrder', sort.order)
        }
        // Note: No need to reset to first page for local sorting since we're sorting all data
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
        } catch (error) {
            console.error('Failed to update vessel:', error)

        }
    }

    const handleDeleteVessel = (vessel: Vessel) => {
        openDeleteModal(vessel)
    }
    
    const handleToggleActive = async (vessel: Vessel, isActive: boolean) => {
        if (!isSystemUser) return
        
        try {
            await updateVesselMutation.mutateAsync({
                id: vessel.id,
                data: {
                    isActive
                }
            })
            
            // Could add a toast notification here
            // toast.push(
            //     <Notification type="success">
            //         Vessel {vessel.name} is now {isActive ? 'active' : 'inactive'}
            //     </Notification>,
            //     { placement: 'top-center' }
            // )
        } catch (error) {
            console.error('Failed to update vessel status:', error)
        }
    }

    const handleConfirmDelete = async () => {
        if (!selectedVessel) return

        // const vesselName = selectedVessel.name

        // // Show loading toast
        // const loadingToastId = toast.push(
        //     <Notification type="info">
        //         Deleting vessel &ldquo;{vesselName}&rdquo;...
        //     </Notification>,
        //     {
        //         placement: 'top-center',
        //     }
        // )

        try {
            await deleteVesselMutation.mutateAsync(selectedVessel.id)
            closeDeleteModal()

            // // Remove loading toast and show success
            // if (loadingToastId) {
            //     const resolvedId = await loadingToastId
            //     if (resolvedId) {
            //         toast.remove(resolvedId)
            //     }
            // }

        } catch (error) {
            console.error('Failed to delete vessel:', error)

            // // Remove loading toast and show error
            // if (loadingToastId) {
            //     const resolvedId = await loadingToastId
            //     if (resolvedId) {
            //         toast.remove(resolvedId)
            //     }
            // }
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
        } catch (error) {
            console.error('Failed to create vessel:', error)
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
                    {createVesselPermissionLoading ? (
                        <div className="w-10 h-10 bg-gray-200 text-gray-400 rounded-md animate-pulse"></div>
                    ) : (
                        canCreateVessel && (
                            <Button
                                variant="solid"
                                onClick={openAddModal}
                                icon={<HiOutlinePlus />}
                                disabled={isLoading}
                            >
                                Add New Vessel
                            </Button>
                        )
                    )}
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
                onSort={handleSort}
                onEdit={handleEditVessel}
                onDelete={handleDeleteVessel}
                onToggleActive={handleToggleActive}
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

            {/* Delete Vessel Modal */}
            <DeleteVesselModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={handleConfirmDelete}
                vessel={selectedVessel}
                loading={deleteVesselMutation.isPending}
            />
        </div>
    )
}
