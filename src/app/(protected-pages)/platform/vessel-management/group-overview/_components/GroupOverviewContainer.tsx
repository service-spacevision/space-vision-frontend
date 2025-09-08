'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import { HiOutlinePlus } from 'react-icons/hi'
import { useGroupOverviewStore } from '../_store/groupOverviewStore'

import { useVesselGroups, useCreateVesselGroup, useDeleteVesselGroup } from '../_api/useGroup'
import StatsCards from './StatsCards'
import FilterSection from './FilterSection'
import GroupsTable from './GroupsTable'
import AddGroupModal from './AddGroupModal'
import DeleteGroupModal from './DeleteGroupModal'
import type { VesselGroup, AddGroupFormData } from '../types'



export default function GroupOverviewContainer() {
    const [isMounted, setIsMounted] = useState(false)
    
    const {
        isAddModalOpen,
        isDeleteModalOpen,
        selectedGroup,
        filters,
        updateFilter,
        resetFilters,
        openAddModal,
        closeAddModal,
        openDeleteModal,
        closeDeleteModal,
    } = useGroupOverviewStore()

    // API hooks
    const { data: vesselGroupsData, isLoading, error: fetchError } = useVesselGroups({
        page: filters.page,
        pageSize: filters.pageSize,
        search: filters.search || undefined,
        status: filters.status || undefined,
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
    })

    const createGroupMutation = useCreateVesselGroup()
    const deleteGroupMutation = useDeleteVesselGroup()

    // Prevent hydration mismatch by only rendering after mount
    useEffect(() => {
        setIsMounted(true)
    }, [])

    // Show error toast when API fails
    useEffect(() => {
        if (fetchError) {
            toast.push(
                <Notification type="danger">
                    Failed to load vessel groups. Please refresh the page.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [fetchError])

    // Extract groups from API response with memoization
    const groups = useMemo(() => vesselGroupsData?.data || [], [vesselGroupsData?.data])
    const totalGroups = useMemo(() => vesselGroupsData?.pagination?.total || 0, [vesselGroupsData?.pagination?.total])

    // Calculate stats from groups
    const stats = useMemo(() => {
        if (!groups || groups.length === 0) {
            return {
                totalGroups: 0,
                activeGroups: 0,
                inactiveGroups: 0,
                totalVessels: 0,
                averageVesselsPerGroup: 0,
            }
        }

        const totalGroupsCount = groups.length
        const activeGroupsCount = groups.filter(group => group?.status === 'active').length
        const inactiveGroupsCount = groups.filter(group => group?.status === 'inactive').length
        const totalVesselsCount = groups.reduce((sum, group) => sum + (group?.vesselCount || 0), 0)
        const averageVesselsPerGroup = totalGroupsCount > 0 ? totalVesselsCount / totalGroupsCount : 0

        return {
            totalGroups: totalGroupsCount,
            activeGroups: activeGroupsCount,
            inactiveGroups: inactiveGroupsCount,
            totalVessels: totalVesselsCount,
            averageVesselsPerGroup: Math.round(averageVesselsPerGroup * 10) / 10,
        }
    }, [groups])

    // Filter and paginate groups (API already handles pagination, but we may need local filtering)
    const { paginatedGroups, totalFilteredGroups } = useMemo(() => {
        // Since API handles most filtering, we just return the groups as is
        // But we can add additional client-side filtering if needed
        return {
            paginatedGroups: groups,
            totalFilteredGroups: totalGroups
        }
    }, [groups, totalGroups])

    const handlePaginationChange = (page: number, pageSize: number) => {
        updateFilter('page', page)
        if (pageSize !== filters.pageSize) {
            updateFilter('pageSize', pageSize)
        }
    }

    const handleEdit = (group: VesselGroup) => {
        // TODO: Implement edit functionality
        console.log('Edit group:', group)
    }

    const handleAddGroup = async (data: AddGroupFormData) => {
        try {
            await createGroupMutation.mutateAsync({
                groupName: data.name
            })
            closeAddModal()
            
            // Show success toast
            toast.push(
                <Notification type="success">
                    Group &ldquo;{data.name}&rdquo; created successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to create group:', error)
            
            // Show error toast
            toast.push(
                <Notification type="danger">
                    Failed to create group. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }

    const handleConfirmDelete = async () => {
        if (selectedGroup) {
            const groupName = selectedGroup.name || selectedGroup.groupName || 'Unknown Group'
            
            // Show loading toast
            const loadingToastId = toast.push(
                <Notification type="info">
                    Deleting group &ldquo;{groupName}&rdquo;...
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
            
            try {
                await deleteGroupMutation.mutateAsync(selectedGroup.id)
                closeDeleteModal()
                
                // Remove loading toast and show success
                if (loadingToastId) {
                    const resolvedId = await loadingToastId
                    if (resolvedId) {
                        toast.remove(resolvedId)
                    }
                }
                
                toast.push(
                    <Notification type="success">
                        Group &ldquo;{groupName}&rdquo; deleted successfully!
                    </Notification>,
                    {
                        placement: 'top-center',
                    }
                )
            } catch (error) {
                console.error('Failed to delete group:', error)
                
                // Remove loading toast and show error
                if (loadingToastId) {
                    const resolvedId = await loadingToastId
                    if (resolvedId) {
                        toast.remove(resolvedId)
                    }
                }
                
                toast.push(
                    <Notification type="danger">
                        Failed to delete group. Please try again.
                    </Notification>,
                    {
                        placement: 'top-center',
                    }
                )
            }
        }
    }

    const handleDelete = (group: VesselGroup) => {
        openDeleteModal(group)
    }

    // Don't render until after hydration to prevent mismatch
    if (!isMounted) {
        return (
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            Vessel Groups
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                            Manage and organize your vessel groups for better fleet control
                        </p>
                    </div>
                    <Button
                        variant="solid"
                        icon={<HiOutlinePlus />}
                        disabled
                    >
                        Add New Group
                    </Button>
                </div>

                {/* Loading Stats Cards */}
                <StatsCards stats={{
                    totalGroups: 0,
                    activeGroups: 0,
                    inactiveGroups: 0,
                    totalVessels: 0,
                    averageVesselsPerGroup: 0
                }} loading={true} />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        Vessel Groups
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        Manage and organize your vessel groups for better fleet control
                    </p>
                </div>
                <Button
                    variant="solid"
                    onClick={openAddModal}
                    icon={<HiOutlinePlus />}
                    disabled={isLoading}
                >
                    Add New Group
                </Button>
            </div>

            {/* Stats Cards */}
            <StatsCards stats={stats} loading={isLoading} />

            {/* Filter Section */}
            <FilterSection
                filters={filters}
                onUpdateFilter={updateFilter}
                onResetFilters={resetFilters}
                totalResults={totalFilteredGroups}
            />

            {/* Groups Table */}
            <GroupsTable
                groups={paginatedGroups}
                loading={isLoading}
                totalItems={totalFilteredGroups}
                filters={filters}
                onPaginationChange={handlePaginationChange}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Add Group Modal */}
            <AddGroupModal
                isOpen={isAddModalOpen}
                onClose={closeAddModal}
                onSubmit={handleAddGroup}
                loading={createGroupMutation.isPending}
            />

            {/* Delete Group Modal */}
            <DeleteGroupModal
                isOpen={isDeleteModalOpen}
                onClose={closeDeleteModal}
                onConfirm={handleConfirmDelete}
                group={selectedGroup}
                loading={deleteGroupMutation.isPending}
            />
        </div>
    )
}
