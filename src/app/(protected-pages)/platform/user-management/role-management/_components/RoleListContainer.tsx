'use client'

import { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import DataTable from '@/components/shared/DataTable'
import Input from '@/components/ui/Input'
import { HiOutlineUserGroup, HiOutlineSearch, HiOutlinePlus, HiOutlineShieldCheck, HiOutlineDotsVertical, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi'
import { useRoles, useDeleteRole } from '../_api/useRoles'
import DeleteRoleModal from './DeleteRoleModal'
import type { Role } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'
import { Dropdown } from '@/components/ui'
import { useComponentPermission } from '@/hooks/usePermissions'

const RoleListContainer = () => {
    const router = useRouter()
    const [searchInput, setSearchInput] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedRole, setSelectedRole] = useState<Role | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Check Permission
    const { hasPermission: canCreateRole, isLoading: createRolePermissionLoading } = useComponentPermission('comp_platform_user_management_role_management_create_role')

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput)
            // Reset to first page when search changes
            if (searchInput.trim() !== debouncedSearch.trim()) {
                setCurrentPage(1)
            }
        }, 500) // 500ms delay

        return () => clearTimeout(timer)
    }, [searchInput, debouncedSearch])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    const { data: rolesResponse, isLoading, error } = useRoles({ 
        currentPage, 
        pageSize,
        search: debouncedSearch.trim() || undefined // Only send search if it's not empty
    })
    const deleteRoleMutation = useDeleteRole()

    const roles = useMemo(() => rolesResponse?.data || [], [rolesResponse?.data])
    const pagination = rolesResponse?.pagination || { total: 0, page: 1, pageSize: 10 }

    console.log({ roles, pagination });

    // Pagination handlers
    const handlePaginationChange = useCallback((page: number) => {
        setCurrentPage(page)
    }, [])

    const handlePageSizeChange = useCallback((size: number) => {
        setPageSize(size)
        setCurrentPage(1) // Reset to first page when page size changes
    }, [])

    const handleCreateRole = useCallback(() => {
        router.push('/platform/user-management/role-management/create')
    }, [router])

    const handleEditRole = useCallback((roleId: number) => {
        router.push(`/platform/user-management/role-management/edit/${roleId}`)
    }, [router])

    const handleDeleteRole = useCallback((role: Role) => {
        setSelectedRole(role)
        setIsDeleteModalOpen(true)
    }, [])

    const handleConfirmDelete = useCallback(async () => {
        if (!selectedRole) return

        const roleName = selectedRole.displayName

        // Show loading toast
        const loadingToastId = toast.push(
            <Notification type="info">
                Deleting role &ldquo;{roleName}&rdquo;...
            </Notification>,
            {
                placement: 'top-center',
            }
        )

        try {
            await deleteRoleMutation.mutateAsync(selectedRole.id)
            setIsDeleteModalOpen(false)
            setSelectedRole(null)

            // Check if we need to go back a page (if this was the last item on the current page)
            if (roles.length === 1 && currentPage > 1) {
                setCurrentPage(currentPage - 1)
            }

            // Remove loading toast and show success
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="success">
                    Role &ldquo;{roleName}&rdquo; deleted successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to delete role:', error)

            // Remove loading toast and show error
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="danger">
                    Failed to delete role. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [selectedRole, deleteRoleMutation, roles.length, currentPage])

    const handleCloseDeleteModal = useCallback(() => {
        if (!deleteRoleMutation.isPending) {
            setIsDeleteModalOpen(false)
            setSelectedRole(null)
        }
    }, [deleteRoleMutation.isPending])

    const handleSearchChange = (value: string) => {
        setSearchInput(value)
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    const ActionDropdown = useCallback(({ role }: { role: Role }) => (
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
            <Dropdown.Item onClick={(e) => {
                e.stopPropagation()
                handleEditRole(role.id)
            }}>
                <HiOutlinePencil className="mr-2" />
                Edit Role
            </Dropdown.Item>
            <Dropdown.Item
                onClick={(e) => {
                    e.stopPropagation()
                    handleDeleteRole(role)
                }}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiOutlineTrash className="mr-2" />
                Delete Role
            </Dropdown.Item>
        </Dropdown>
    ), [handleEditRole, handleDeleteRole])

    // Define columns for DataTable
    const columns = useMemo<ColumnDef<Role>[]>(() => [
        {
            header: 'Role Details',
            accessorKey: 'name',
            enableSorting: true,
            cell: ({ row }) => {
                const role = row.original
                return (
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                            <HiOutlineShieldCheck className="w-5 h-5 text-blue-deepest dark:text-blue-lightest" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                {role.displayName}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                {role.name}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Description',
            accessorKey: 'description',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="max-w-xs">
                    <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        {row.original.description || 'No description'}
                    </span>
                </div>
            )
        },
        {
            header: 'Permissions',
            accessorKey: 'permissions',
            enableSorting: false,
            cell: ({ row }) => {
                const permissions = row.original.permissions
                let permissionCount = 0

                if (permissions) {
                    try {
                        const apiPerms = Array.isArray(permissions.api_permissions) ? permissions.api_permissions : []
                        const componentPerms = Array.isArray(permissions.component_permissions) ? permissions.component_permissions : []
                        const navPerms = Array.isArray(permissions.navigation_permissions) ? permissions.navigation_permissions : []
                        permissionCount = apiPerms.length + componentPerms.length + navPerms.length
                    } catch {
                        permissionCount = 0
                    }
                }

                return (
                    <div className="text-center">
                        <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                            {permissionCount} permissions
                        </Badge>
                    </div>
                )
            }
        },
        {
            header: 'Vessel Groups',
            accessorKey: 'permittedVesselGroups',
            enableSorting: false,
            cell: ({ row }) => {
                const vesselGroupCount = row.original.permittedVesselGroups?.length || 0
                return (
                    <div className="text-center">
                        <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                            {vesselGroupCount} groups
                        </Badge>
                    </div>
                )
            }
        },
        {
            header: 'Created',
            accessorKey: 'createdAt',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                    {new Date(row.original.createdAt).toLocaleDateString()}
                </div>
            )
        },
        {
            header: () => <div className="text-right">Actions</div>,
            accessorKey: 'id',
            enableSorting: false,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <ActionDropdown role={row.original} />
                </div>
            )
        }
    ], [ActionDropdown])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Spinner size="lg" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                    <HiOutlineUserGroup className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Role Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Manage user roles and their permissions across your organization
                </p>
            </div>

            {/* Action Card */}
            <Card className="overflow-hidden bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-xl">
                <div className="bg-gradient-to-r from-blue-base to-blue-medium px-8 py-6 rounded-2xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                                <HiOutlineUserGroup className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">
                                    Role Configuration
                                </h2>
                                <p className="text-white/90 text-sm">
                                    Create and manage roles for your organization
                                </p>
                            </div>
                        </div>
                        {
                            createRolePermissionLoading ? (
                                <div className="w-32 h-12 bg-gray-200 rounded-md animate-pulse"></div>
                            ) : (
                                canCreateRole && (<Button
                                    variant="solid"
                                    size="lg"
                                    onClick={handleCreateRole}
                                    className="px-8 py-4 bg-white hover:bg-gray-50 text-blue-base font-semibold shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-200"
                                    icon={<HiOutlinePlus />}
                                >
                                    Create Role
                                </Button>)
                            )
                        }
                    </div>
                </div>
            </Card>

            {/* Error Message */}
            {error && (
                <Card className="p-4 bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
                    <p className="text-red-700 dark:text-red-400 text-center">
                        {error.message || 'Failed to load roles'}
                    </p>
                </Card>
            )}

            {/* Roles Table */}
            <Card className="p-6">
                    <div className="space-y-6">
                        {/* Table Header */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                                    <HiOutlineShieldCheck className="w-5 h-5 text-blue-deepest dark:text-blue-lightest" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                        All Roles ({pagination.total})
                                    </h2>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Manage role permissions and access controls
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <Input
                                        ref={searchInputRef}
                                        type="text"
                                        placeholder="Search roles..."
                                        value={searchInput}
                                        onChange={(e) => handleSearchChange(e.target.value)}
                                        onFocus={handleSearchFocus}
                                        onBlur={handleSearchBlur}
                                        className="pl-10 pr-4 py-2 w-64"
                                        disabled={isLoading}
                                    />
                                    <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                </div>
                            </div>
                        </div>

                        {/* DataTable */}
                        <DataTable
                            columns={columns}
                            data={roles}
                            loading={isLoading}
                            noData={roles.length === 0 && !isLoading}
                            pagingData={{
                                total: pagination.total,
                                pageIndex: pagination.page,
                                pageSize: pagination.pageSize,
                            }}
                            onPaginationChange={handlePaginationChange}
                            onSelectChange={handlePageSizeChange}
                            className="border-0"
                            customNoDataIcon={
                                <div className="text-center py-12">
                                    <HiOutlineShieldCheck className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                        No roles found
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        {debouncedSearch.trim()
                                            ? 'Try adjusting your search criteria.'
                                            : 'Get started by creating a new role.'
                                        }
                                    </p>
                                </div>
                            }
                        />
                    </div>
                </Card>

            {/* Delete Role Modal */}
            <DeleteRoleModal
                isOpen={isDeleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                role={selectedRole}
                loading={deleteRoleMutation.isPending}
            />
        </div>
    )
}

export default RoleListContainer