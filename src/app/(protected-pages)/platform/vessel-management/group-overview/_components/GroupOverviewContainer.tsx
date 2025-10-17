'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import { HiOutlinePlus } from 'react-icons/hi'
import { useGroupOverviewStore } from '../_store/groupOverviewStore'

import { useVesselGroups, useCreateVesselGroup, useUpdateVesselGroup, useDeleteVesselGroup, useGroupedVessels } from '../_api/useGroup'
import GroupsTable from './GroupsTable'
import GroupedVesselsTreeView from './GroupedVesselsTreeView'
import ViewToggle from './ViewToggle'
import AddGroupModal from './AddGroupModal'
import EditGroupModal from './EditGroupModal'
import DeleteGroupModal from './DeleteGroupModal'
import type { VesselGroup, AddGroupFormData, GroupWithVessels } from '../types'
import { useComponentPermission } from '@/hooks/usePermissions'
import { useSystemUser } from '@/hooks/useSystemUser'



export default function GroupOverviewContainer() {
    const [isMounted, setIsMounted] = useState(false)

    const {
        isAddModalOpen,
        isEditModalOpen,
        isDeleteModalOpen,
        selectedGroup,
        currentView,
        filters,
        treeViewFilters,
        updateFilter,
        updateTreeViewFilter,
        setCurrentView,
        openAddModal,
        closeAddModal,
        openEditModal,
        closeEditModal,
        openDeleteModal,
        closeDeleteModal,
    } = useGroupOverviewStore()

    // Check permissions
    const { hasPermission: canCreateGroup, isLoading: createGroupPermissionLoading } = useComponentPermission('comp_platform_vessel_management_group_overview_add_group')
    
    // Check if user is system user (can toggle group active status)
    const isSystemUser = useSystemUser()

    // API hooks
    const { data: vesselGroupsData, isLoading, error: fetchError } = useVesselGroups({
        currentPage: filters.page,
        pageSize: filters.pageSize,
        // search: filters.search || undefined,
        groupName: filters.search || undefined,
    }, currentView === 'table')

    const { data: groupedVesselsData, isLoading: isLoadingGroupedVessels, error: groupedVesselsError } = useGroupedVessels(
        {
            ...treeViewFilters,
            currentPage: treeViewFilters.currentPage || 1,
            pageSize: treeViewFilters.pageSize || 10,
        },
        currentView === 'tree'
    )

    const createGroupMutation = useCreateVesselGroup()
    const updateGroupMutation = useUpdateVesselGroup()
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

    useEffect(() => {
        if (groupedVesselsError) {
            toast.push(
                <Notification type="danger">
                    Failed to load grouped vessels. Please refresh the page.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [groupedVesselsError])

    // Extract groups from API response with memoization
    const groups = useMemo(() => vesselGroupsData?.data || [], [vesselGroupsData?.data])
    const totalGroups = useMemo(() => vesselGroupsData?.pagination?.total || 0, [vesselGroupsData?.pagination?.total])

    // Use groups directly from API
    const paginatedGroups = groups
    const totalFilteredGroups = totalGroups

    const handlePaginationChange = (page: number, pageSize: number) => {
        updateFilter('page', page)
        if (pageSize !== filters.pageSize) {
            updateFilter('pageSize', pageSize)
        }
    }

    const handleTreeViewPaginationChange = (page: number, pageSize: number) => {
        updateTreeViewFilter('currentPage', page)
        if (pageSize !== (treeViewFilters.pageSize || 10)) {
            updateTreeViewFilter('pageSize', pageSize)
        }
    }

    const handleEdit = (group: VesselGroup) => {
        openEditModal(group)
    }

    const handleEditGroupFromTree = (group: GroupWithVessels) => {
        // Convert GroupWithVessels to VesselGroup format for the modal
        const vesselGroup: VesselGroup = {
            id: group.id,
            groupName: group.groupName,
            name: group.groupName,
            vesselCount: group.vessels.length,
            status: 'active', // Default status since it's not in the API response
            createdAt: group.createdAt,
            updatedAt: group.updatedAt,
            activeVessels: group.vessels.length, // Assume all are active for now
            inactiveVessels: 0,
            maintenanceVessels: 0,
            totalDataUsage: 0, // This would need to be calculated if available
            isActive: true // Default to active since it's not in the API response
        }
        openEditModal(vesselGroup)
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

    const handleEditGroup = async (data: AddGroupFormData) => {
        if (!selectedGroup) return

        try {
            await updateGroupMutation.mutateAsync({
                id: selectedGroup.id,
                data: { groupName: data.name }
            })
            closeEditModal()

            // Show success toast
            toast.push(
                <Notification type="success">
                    Group &ldquo;{data.name}&rdquo; updated successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to update group:', error)

            // Show error toast
            toast.push(
                <Notification type="danger">
                    Failed to update group. Please try again.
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
    
    const handleToggleActive = async (group: VesselGroup, isActive: boolean) => {
        if (!isSystemUser) return
        
        try {
            await updateGroupMutation.mutateAsync({
                id: group.id,
                data: {
                    isActive
                }
            })
            
            // Show success toast
            toast.push(
                <Notification type="success">
                    Group &ldquo;{group.name || group.groupName}&rdquo; is now {isActive ? 'active' : 'inactive'}
                </Notification>,
                { placement: 'top-center' }
            )
        } catch (error) {
            console.error('Failed to update group status:', error)
            
            // Show error toast
            toast.push(
                <Notification type="danger">
                    Failed to update group status. Please try again.
                </Notification>,
                { placement: 'top-center' }
            )
        }
    }

    const handleDeleteGroupFromTree = (group: GroupWithVessels) => {
        // Convert GroupWithVessels to VesselGroup format for the modal
        const vesselGroup: VesselGroup = {
            id: group.id,
            groupName: group.groupName,
            name: group.groupName,
            vesselCount: group.vessels.length,
            status: 'active', // Default status since it's not in the API response
            createdAt: group.createdAt,
            updatedAt: group.updatedAt,
            activeVessels: group.vessels.length, // Assume all are active for now
            inactiveVessels: 0,
            maintenanceVessels: 0,
            totalDataUsage: 0, // This would need to be calculated if available
            isActive: true // Default to active since it's not in the API response
        }
        openDeleteModal(vesselGroup)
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
                   {
                    createGroupPermissionLoading ? (
                        <div className="w-32 h-10 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
                    ) : (
                        canCreateGroup && (
                            <Button
                                variant="solid"
                                onClick={openAddModal}
                                icon={<HiOutlinePlus />}
                                disabled={true}
                            >
                                Add New Group
                            </Button>
                        )
                    )}
                </div>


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
                <div className="flex items-center gap-4">
                    <ViewToggle
                        currentView={currentView}
                        onViewChange={setCurrentView}
                        disabled={isLoading || isLoadingGroupedVessels}
                    />
                    {createGroupPermissionLoading ? (
                        <div className="w-32 h-10 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse"></div>
                    ) : (
                        canCreateGroup && (
                            <Button
                                variant="solid"
                                onClick={openAddModal}
                                icon={<HiOutlinePlus />}
                                disabled={isLoading || isLoadingGroupedVessels}
                            >
                                Add New Group
                            </Button>
                        )
                    )}
                </div>
            </div>



            {/* Content - Table or Tree View */}
            {currentView === 'table' ? (
                <GroupsTable
                    groups={paginatedGroups}
                    loading={isLoading}
                    totalItems={totalFilteredGroups}
                    filters={filters}
                    onPaginationChange={handlePaginationChange}
                    onSearchChange={(search) => updateFilter('search', search)}
                    onSort={() => {
                        // Client-side sorting only, no API call
                    }}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleActive={handleToggleActive}
                />
            ) : (
                <GroupedVesselsTreeView
                    groupedData={groupedVesselsData?.data || []}
                    loading={isLoadingGroupedVessels}
                    filters={treeViewFilters}
                    totalItems={groupedVesselsData?.pagination?.totalItems || 0}
                    onSearchChange={(search) => updateTreeViewFilter('search', search)}
                    onPaginationChange={handleTreeViewPaginationChange}
                    onEditGroup={handleEditGroupFromTree}
                    onDeleteGroup={handleDeleteGroupFromTree}
                />
            )}

            {/* Add Group Modal */}
            <AddGroupModal
                isOpen={isAddModalOpen}
                onClose={closeAddModal}
                onSubmit={handleAddGroup}
                loading={createGroupMutation.isPending}
            />

            {/* Edit Group Modal */}
            <EditGroupModal
                isOpen={isEditModalOpen}
                onClose={closeEditModal}
                onSubmit={handleEditGroup}
                group={selectedGroup}
                loading={updateGroupMutation.isPending}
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
