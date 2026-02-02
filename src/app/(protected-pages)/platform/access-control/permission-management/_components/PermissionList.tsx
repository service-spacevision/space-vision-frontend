'use client'

import { useMemo, useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlinePlus, HiOutlineSearch, HiOutlinePencil, HiOutlineTrash, HiOutlineShieldCheck, HiOutlineDotsVertical } from 'react-icons/hi'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Dropdown } from '@/components/ui/Dropdown'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import DataTable from '@/components/shared/DataTable'
import { useDeletePermission, usePermissions } from '../_api/usePermission'
import DeletePermissionModal from './DeletePermissionModal'
import type { Permission } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'

interface PermissionListProps {
    onCreateNew: () => void
    onEdit: (permission: Permission) => void
    searchQuery: string
    onSearchChange: (value: string) => void
    currentPage: number
    pageSize: number
    onPageChange: (page: number) => void
    onPageSizeChange: (size: number) => void
}

export default function PermissionList({
    onCreateNew,
    onEdit,
    searchQuery,
    onSearchChange,
    currentPage,
    pageSize,
    onPageChange,
    onPageSizeChange
}: PermissionListProps) {
    // Fetch permissions with current filters
    const {
        data: permissionsData,
        isLoading,
        error
    } = usePermissions({
        name: searchQuery || undefined, // Search by name
        currentPage: (typeof currentPage === 'number' && !isNaN(currentPage) && currentPage > 0) ? currentPage : 1,
        pageSize: (typeof pageSize === 'number' && !isNaN(pageSize) && pageSize > 0) ? pageSize : 10
    })

    const deletePermissionMutation = useDeletePermission()

    // Delete modal state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [permissionToDelete, setPermissionToDelete] = useState<Permission | null>(null)

    const handleSearchChange = (value: string) => {
        onSearchChange(value)
    }

    const handleDelete = useCallback((permission: Permission) => {
        setPermissionToDelete(permission)
        setDeleteModalOpen(true)
    }, [])

    const handleConfirmDelete = useCallback(async () => {
        if (!permissionToDelete) return

        const permissionName = permissionToDelete.name

        // Show loading toast
        const loadingToastId = toast.push(
            <Notification type="info">
                Deleting permission &ldquo;{permissionName}&rdquo;...
            </Notification>,
            {
                placement: 'top-center',
            }
        )

        try {
            await deletePermissionMutation.mutateAsync(permissionToDelete.id)
            setDeleteModalOpen(false)
            setPermissionToDelete(null)

            // Remove loading toast and show success
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="success">
                    Permission &ldquo;{permissionName}&rdquo; deleted successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to delete permission:', error)

            // Remove loading toast and show error
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="danger">
                    Failed to delete permission. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [permissionToDelete, deletePermissionMutation])

    const handleCloseDeleteModal = useCallback(() => {
        if (!deletePermissionMutation.isPending) {
            setDeleteModalOpen(false)
            setPermissionToDelete(null)
        }
    }, [deletePermissionMutation.isPending])

    const ActionDropdown = useCallback(({ permission }: { permission: Permission }) => (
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
            <Dropdown.Item onClick={() => onEdit(permission)}>
                <HiOutlinePencil className="mr-2" />
                Edit Permission
            </Dropdown.Item>
            <Dropdown.Item
                onClick={() => handleDelete(permission)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiOutlineTrash className="mr-2" />
                Delete Permission
            </Dropdown.Item>
        </Dropdown>
    ), [onEdit, handleDelete])

    const formatScope = (scope: string) => {
        if (!scope) return 'Unknown'
        switch (scope) {
            case 'own': return 'Own'
            case 'organization': return 'Organization'
            case 'global': return 'Global'
            default: return scope
        }
    }

    const formatCategory = (category: string) => {
        if (!category) return 'Unknown'
        return category.charAt(0).toUpperCase() + category.slice(1)
    }

    const formatSection = (section: string) => {
        if (!section) return 'Unknown'
        return section.charAt(0).toUpperCase() + section.slice(1)
    }

    const getScopeBadgeColor = (scope: string) => {
        if (!scope) return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        switch (scope) {
            case 'own': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            case 'organization': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
            case 'global': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }
    }

    const getCategoryBadgeColor = (category: string) => {
        if (!category) return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        switch (category) {
            case 'navigation': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
            case 'api': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
            case 'data': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
            case 'system': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }
    }

    const permissions = useMemo(() => permissionsData?.data || [], [permissionsData?.data])
    const totalCount = useMemo(() => {
        const total = permissionsData?.pagination?.total
        // Debug logging to help identify NaN source
        if (process.env.NODE_ENV === 'development') {
            console.log('PermissionList pagination data:', {
                total,
                currentPage,
                pageSize,
                hasData: !!permissionsData,
                hasPagination: !!permissionsData?.pagination
            })
        }
        // Ensure we always return a valid number
        return (typeof total === 'number' && !isNaN(total) && total >= 0) ? total : 0
    }, [permissionsData, currentPage, pageSize])

    const columns = useMemo<ColumnDef<Permission>[]>(() => [
        {
            header: 'Permission',
            accessorKey: 'name',
            enableSorting: true,
            cell: ({ row }) => {
                const permission = row.original
                return (
                    <div className="flex items-center space-x-3 w-84">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <HiOutlineShieldCheck className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100" title={permission.name || ''}>
                                {permission.name && permission.name.length > 30 ? `${permission.name.slice(0, 30)}...` : (permission.name || 'N/A')}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                ID: {permission.id || 'N/A'}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Resource & Action',
            accessorKey: 'resource',
            maxSize: 300,
            enableSorting: true,
            cell: ({ row }) => {
                const permission = row.original
                return (
                    <div className='w-40'>
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {permission.resource || 'N/A'}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                            {permission.action || 'N/A'}
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Scope',
            accessorKey: 'scope',
            enableSorting: true,
            cell: ({ row }) => (
                <Badge className={getScopeBadgeColor(row.original.scope || '')}>
                    {formatScope(row.original.scope || '')}
                </Badge>
            )
        },
        {
            header: 'Category',
            accessorKey: 'category',
            enableSorting: true,
            cell: ({ row }) => (
                <Badge className={getCategoryBadgeColor(row.original.category || '')}>
                    {formatCategory(row.original.category || '')}
                </Badge>
            )
        },
        {
            header: 'Section',
            accessorKey: 'section',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-900 dark:text-gray-100">
                    {formatSection(row.original.section || '')}
                </div>
            )
        },
        {
            header: 'Description',
            accessorKey: 'description',
            enableSorting: false,
            cell: ({ row }) => (
                <div className="text-sm text-gray-900 dark:text-gray-100 max-w-xs truncate">
                    {row.original.description || 'N/A'}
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
                    <ActionDropdown permission={row.original} />
                </div>
            )
        },
    ], [ActionDropdown])

    if (error) {
        return (
            <div className="text-center py-12">
                <p className="text-red-500">Error loading permissions. Please try again.</p>
            </div>
        )
    }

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
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <HiOutlineShieldCheck className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                    Permissions ({totalCount.toString()})
                                </h2>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Manage access permissions for your application
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            {/* Search Input */}
                            <div className="relative">
                                <Input
                                    type="text"
                                    placeholder="Search permissions..."
                                    value={searchQuery}
                                    onChange={(e) => handleSearchChange(e.target.value)}
                                    className="pl-10 w-64"
                                />
                                <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                            
                            {/* Create New Button */}
                            <Button
                                variant="solid"
                                onClick={onCreateNew}
                                icon={<HiOutlinePlus />}
                                className="bg-primary hover:bg-primary/90"
                            >
                                Add Permission
                            </Button>
                        </div>
                    </div>

                    {/* DataTable */}
                    <DataTable
                        columns={columns}
                        data={permissions}
                        loading={isLoading}
                        noData={permissions.length === 0 && !isLoading}
                        pagingData={{
                            total: totalCount,
                            pageIndex: (typeof currentPage === 'number' && !isNaN(currentPage) && currentPage > 0) ? currentPage : 1,
                            pageSize: (typeof pageSize === 'number' && !isNaN(pageSize) && pageSize > 0) ? pageSize : 10,
                        }}
                        onPaginationChange={onPageChange}
                        onSelectChange={onPageSizeChange}
                        customNoDataIcon={
                            <div className="text-center py-12">
                                <HiOutlineShieldCheck className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {searchQuery ? 'No permissions found' : 'No permissions yet'}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    {searchQuery
                                        ? 'Try adjusting your search criteria.'
                                        : 'Get started by creating your first permission.'
                                    }
                                </p>
                                {!searchQuery && (
                                    <Button
                                        variant="solid"
                                        className="mt-4 bg-primary"
                                        onClick={onCreateNew}
                                        icon={<HiOutlinePlus />}
                                    >
                                        Add Permission
                                    </Button>
                                )}
                            </div>
                        }
                    />
                </div>
            </Card>

            {/* Delete Permission Modal */}
            <DeletePermissionModal
                isOpen={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                permission={permissionToDelete}
                loading={deletePermissionMutation.isPending}
            />
        </motion.div>
    )
}