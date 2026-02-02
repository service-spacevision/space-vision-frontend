'use client'

import { useMemo, useCallback, useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Dropdown } from '@/components/ui'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import DataTable from '@/components/shared/DataTable'
import { HiOutlineOfficeBuilding, HiOutlineSearch, HiOutlinePlus, HiOutlineDotsVertical, HiOutlinePencil, HiTrash, HiOutlineUserAdd } from 'react-icons/hi'
import { motion } from 'framer-motion'
import type { ColumnDef } from '@/components/shared/DataTable'
import { useOrganizations, useDeleteOrganization } from '../_api/useOrganization'
import { useSuperUser } from '@/hooks/useSuperUser'
import DeleteOrganizationModal from './DeleteOrganizationModal'
import type { Organization } from '../_services/organizationService'
import { useComponentPermission } from '@/hooks/usePermissions'

interface OrganizationListProps {
    onCreateNew: () => void
    onEdit: (organization: Organization) => void
    onAddUser: (organization: Organization) => void
    searchQuery: string
    onSearchChange: (value: string) => void
    currentPage: number
    pageSize: number
    onPageChange: (page: number) => void
    onPageSizeChange: (size: number) => void
}

export default function OrganizationList({
    onCreateNew,
    onEdit,
    onAddUser,
    searchQuery,
    onSearchChange,
    currentPage,
    pageSize,
    onPageChange,
    onPageSizeChange
}: OrganizationListProps) {
    // Delete modal state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [organizationToDelete, setOrganizationToDelete] = useState<Organization | null>(null)

    // Check permissions
    const { hasPermission: canCreateOrganization, isLoading: createOrganizationPermissionLoading } = useComponentPermission('comp_platform_organization_management_organization_create_new_organization')

    // Fetch organizations with API hooks
    const { data: organizationsData, isLoading } = useOrganizations({
        currentPage,
        pageSize,
        search: searchQuery || undefined,
    })

    const deleteOrganizationMutation = useDeleteOrganization()

    // Permission check
    const isSuperUser = useSuperUser()
    
    // Track hydration to prevent hydration mismatch
    const [isHydrated, setIsHydrated] = useState(false)
    
    useEffect(() => {
        setIsHydrated(true)
    }, [])

    // Extract organizations from API response with memoization
    const organizations = useMemo(() => organizationsData?.data || [], [organizationsData?.data])
    const totalCount = useMemo(() => organizationsData?.pagination?.total || 0, [organizationsData?.pagination?.total])
    const totalPages = useMemo(() => Math.ceil(totalCount / pageSize), [totalCount, pageSize])

    const handleDelete = useCallback((organization: Organization) => {
        setOrganizationToDelete(organization)
        setDeleteModalOpen(true)
    }, [])

    const handleConfirmDelete = useCallback(async () => {
        if (!organizationToDelete) return

        const organizationName = organizationToDelete.name

        // Show loading toast
        const loadingToastId = toast.push(
            <Notification type="info">
                Deleting organization &ldquo;{organizationName}&rdquo;...
            </Notification>,
            {
                placement: 'top-center',
            }
        )

        try {
            await deleteOrganizationMutation.mutateAsync(organizationToDelete.id)
            setDeleteModalOpen(false)
            setOrganizationToDelete(null)

            // Remove loading toast and show success
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="success">
                    Organization &ldquo;{organizationName}&rdquo; deleted successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to delete organization:', error)

            // Remove loading toast and show error
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="danger">
                    Failed to delete organization. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [organizationToDelete, deleteOrganizationMutation])

    const handleCloseDeleteModal = useCallback(() => {
        if (!deleteOrganizationMutation.isPending) {
            setDeleteModalOpen(false)
            setOrganizationToDelete(null)
        }
    }, [deleteOrganizationMutation.isPending])

    const handleEdit = useCallback((organization: Organization) => {
        onEdit(organization)
    }, [onEdit])

    const handleAddUser = useCallback((organization: Organization) => {
        onAddUser(organization)
    }, [onAddUser])

    const ActionDropdown = useCallback(({ organization }: { organization: Organization }) => (
        <Dropdown
            trigger="click"
            placement="bottom-end"
            title={
                <Button
                    variant="plain"
                    size="xs"
                    icon={<HiOutlineDotsVertical />}
                />
            }
        >
            <Dropdown.Item onClick={() => handleEdit(organization)}>
                <HiOutlinePencil className="mr-2" />
                Edit Organization
            </Dropdown.Item>

            <Dropdown.Item onClick={() => handleAddUser(organization)}>
                <HiOutlineUserAdd className="mr-2" />
                Add User
            </Dropdown.Item>

            {isHydrated && isSuperUser && (
                <Dropdown.Item
                    onClick={() => handleDelete(organization)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                    <HiTrash className="mr-2" />
                    Delete Organization
                </Dropdown.Item>
            )}
        </Dropdown>
    ), [handleEdit, handleAddUser, handleDelete, isSuperUser, isHydrated])

    const columns = useMemo<ColumnDef<Organization>[]>(() => [
        {
            header: 'Organization',
            accessorKey: 'name',
            enableSorting: true,
            cell: ({ row }) => {
                const org = row.original
                return (
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                            {org.logo ? (
                                <img
                                    src={org.logo}
                                    alt={org.name}
                                    className="w-8 h-8 object-contain rounded"
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement
                                        target.style.display = 'none'
                                        const parent = target.parentElement!
                                        parent.innerHTML = `<span class="text-sm font-medium text-blue-deepest dark:text-blue-lightest">${org.name.charAt(0).toUpperCase()}</span>`
                                    }}
                                />
                            ) : (
                                <span className="text-sm font-medium text-blue-deepest dark:text-blue-lightest">
                                    {org.name.charAt(0).toUpperCase()}
                                </span>
                            )}
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {org.name}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                {org.description}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Parent Organization',
            accessorKey: 'parent_org_name',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                    {row.original.parent_org_name || '-'}
                </div>
            )
        },
        {
            header: 'Subscription',
            accessorKey: 'subscription_id',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {row.original.subscription_id}
                    </Badge>
                </div>
            )
        },
        {
            header: () => <div className="text-center">Created Date</div>,
            accessorKey: 'createdAt',
            enableSorting: false,
            maxSize: 100,
            cell: ({ row }) => (
                <div className="text-sm text-center text-gray-600 dark:text-gray-400">
                    {new Date(row.original.createdAt).toLocaleDateString()}
                </div>
            )
        },
        {
            header: () => <div className="text-right">Actions</div>,
            id: 'actions',
            enableSorting: false,
            maxSize: 100,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <ActionDropdown organization={row.original} />
                </div>
            )
        }

    ], [ActionDropdown])

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
        >
            <Card className="p-6">
                <div className="space-y-6">
                    {/* Header with actions */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                                <HiOutlineOfficeBuilding className="w-5 h-5 text-blue-deepest dark:text-blue-lightest" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    Organizations ({totalCount})
                                </h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Manage your organization structure and hierarchy
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            {/* Search Input */}
                            <div className="relative">
                                <Input
                                    type="text"
                                    placeholder="Search organizations..."
                                    value={searchQuery}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    className="pl-10 w-64"
                                />
                                <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>

                            {/* Create New Button */}
                            {createOrganizationPermissionLoading ? (
                                <div className="w-10 h-10 bg-gray-200 text-gray-400 rounded-md animate-pulse"></div>
                            ) : (
                                canCreateOrganization && isHydrated && (
                                    <Button
                                        variant="solid"
                                        onClick={onCreateNew}
                                        icon={<HiOutlinePlus />}
                                        className="bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter"
                                    >
                                        Create Organization
                                    </Button>
                                )
                            )}
                        </div>
                    </div>

                    {/* DataTable */}
                    <DataTable
                        columns={columns}
                        data={organizations}
                        loading={isLoading}
                        noData={organizations.length === 0 && !isLoading}
                        pagingData={{
                            total: totalCount,
                            pageIndex: currentPage,
                            pageSize: pageSize,
                        }}
                        onPaginationChange={(page) => {
                            onPageChange(page)
                        }}
                        onSelectChange={(newPageSize) => {
                            onPageSizeChange(newPageSize)
                        }}
                        customNoDataIcon={
                            <div className="text-center py-12">
                                <HiOutlineOfficeBuilding className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {searchQuery ? 'No organizations found' : 'No organizations yet'}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    {searchQuery
                                        ? 'Try adjusting your search criteria.'
                                        : 'Get started by creating your first organization.'
                                    }
                                </p>
                                {!searchQuery && (
                                    <Button
                                        variant="solid"
                                        className="mt-4 bg-gradient-to-r from-blue-base to-blue-medium"
                                        onClick={onCreateNew}
                                        icon={<HiOutlinePlus />}
                                    >
                                        Create Organization
                                    </Button>
                                )}
                            </div>
                        }
                    />

                    {/* Footer */}
                    {organizations.length > 0 && (
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
                            <span>
                                Showing {organizations.length} of {totalCount} organizations
                            </span>
                            <span>
                                Page {currentPage} of {totalPages}
                            </span>
                        </div>
                    )}
                </div>
            </Card>

            {/* Delete Organization Modal */}
            <DeleteOrganizationModal
                isOpen={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                organization={organizationToDelete}
                loading={deleteOrganizationMutation.isPending}
            />
        </motion.div>
    )
}