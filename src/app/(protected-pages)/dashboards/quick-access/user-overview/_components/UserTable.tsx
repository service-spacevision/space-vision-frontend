'use client'

import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import {
    Button,
    Badge,
    Card,
    Input,
    Dropdown
} from '@/components/ui'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import DataTable from '@/components/shared/DataTable'
import { ColumnDef } from '@tanstack/react-table'
import { useUsers, useDeleteUser } from '../_api/useUsers'
import { User } from '../_services/usersService'
import { HiTrash, HiOutlineDotsVertical, HiUser, HiSearch, HiOutlinePencil } from 'react-icons/hi'
import debounce from 'lodash/debounce'
import { useSystemUser } from '@/hooks/useSystemUser'
import EditUserModal from './EditUserModal'
import DeleteUserModal from './DeleteUserModal'

interface UserFilters {
    page: number
    pageSize: number
    search?: string
}

const UserTable = () => {
    // Local state for filters
    const [filters, setFilters] = useState<UserFilters>({
        page: 1,
        pageSize: 10,
        search: ''
    })

    // Search input state
    const [searchInput, setSearchInput] = useState('')
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Edit modal state
    const [editModalOpen, setEditModalOpen] = useState(false)
    const [selectedUser, setSelectedUser] = useState<User | null>(null)

    // Delete modal state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [userToDelete, setUserToDelete] = useState<User | null>(null)

    // API hooks
    const { data: usersData, isLoading } = useUsers(filters)
    const deleteUserMutation = useDeleteUser()

    // Permission checks
    const isSystemUser = useSystemUser()

    console.log({isSystemUser});
    

    const users = usersData?.data || []
    const totalItems = usersData?.pagination?.total || 0

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }))
        }, 500), // 500ms delay
        []
    )

    // Update local search input when filters.search changes (e.g., from external reset)
    useEffect(() => {
        setSearchInput(filters.search || '')
    }, [filters.search])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    // Handle search input change
    const handleSearchInputChange = (value: string) => {
        setSearchInput(value)
        debouncedSearch(value)
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])

    // Role mapping for display
    // const getRoleName = (roleId: number) => {
    //     const roleMap: Record<number, string> = {
    //         1: 'Team Member',
    //         2: 'Manager', 
    //         4: 'Admin',
    //         1796: 'Special Role',
    //         1862: 'Senior Role'
    //     }
    //     return roleMap[roleId] || `Role ${roleId}`
    // }

    const getRoleBadgeClass = useCallback((name: string) => {
        switch (name) {
            case "admin": // Admin
                return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 border border-red-200 dark:border-red-800'
            case "manager": // Manager
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800'
            case "system": // Team Member
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border border-green-200 dark:border-green-800'
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300 border border-gray-200 dark:border-gray-800'
        }
    }, [])

    const getStatusBadgeClass = useCallback((isActive: boolean) => {
        return isActive
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border border-green-200 dark:border-green-800'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300 border border-gray-200 dark:border-gray-800'
    }, [])

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    const handleDeleteUser = useCallback((user: User) => {
        setUserToDelete(user)
        setDeleteModalOpen(true)
    }, [])

    const handleConfirmDelete = useCallback(async () => {
        if (!userToDelete) return

        const userEmail = userToDelete.email

        // Show loading toast
        const loadingToastId = toast.push(
            <Notification type="info">
                Deleting user &ldquo;{userEmail}&rdquo;...
            </Notification>,
            {
                placement: 'top-center',
            }
        )

        try {
            await deleteUserMutation.mutateAsync(userToDelete.id)
            setDeleteModalOpen(false)
            setUserToDelete(null)

            // Remove loading toast and show success
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="success">
                    User &ldquo;{userEmail}&rdquo; deleted successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to delete user:', error)

            // Remove loading toast and show error
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="danger">
                    Failed to delete user. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [userToDelete, deleteUserMutation])

    const handleCloseDeleteModal = useCallback(() => {
        if (!deleteUserMutation.isPending) {
            setDeleteModalOpen(false)
            setUserToDelete(null)
        }
    }, [deleteUserMutation.isPending])

    const handleEditUser = useCallback((user: User) => {
        setSelectedUser(user)
        setEditModalOpen(true)
    }, [])

    const handleCloseEditModal = useCallback(() => {
        setEditModalOpen(false)
        setSelectedUser(null)
    }, [])

    const ActionDropdown = useCallback(({ user }: { user: User }) => (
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
            {
                isSystemUser && (
                    <Dropdown.Item onClick={() => handleEditUser(user)}>
                        <HiOutlinePencil className="mr-2" />
                        Edit User
                    </Dropdown.Item>
                )
            }


            {
                isSystemUser && (
                    <Dropdown.Item
                        onClick={() => handleDeleteUser(user)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                        <HiTrash className="mr-2" />
                        Delete User
                    </Dropdown.Item>
                )
            }
        </Dropdown>
    ), [handleEditUser, handleDeleteUser, isSystemUser])

    const columns = useMemo<ColumnDef<User>[]>(() => {
        const baseColumns: ColumnDef<User>[] = [
            {
                header: 'User Details',
                accessorKey: 'email',
                enableSorting: true,
                cell: ({ row }) => {
                    const user = row.original
                    return (
                        <div className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                    <HiUser className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                    {user.email}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    {user.fullName || user.username || 'No name'}
                                </div>
                            </div>
                        </div>
                    )
                }
            },
            {
                header: 'Role',
                accessorKey: 'roleId',
                enableSorting: true,
                cell: ({ row }) => (
                    <Badge
                        className={getRoleBadgeClass(row.original.role.name)}
                    >
                        {/* {getRoleName(row.original.roleId)} */}
                        {row.original.role.name}
                    </Badge>
                )
            },
            {
                header: 'Status',
                accessorKey: 'isActive',
                enableSorting: true,
                cell: ({ row }) => (
                    <Badge
                        className={getStatusBadgeClass(row.original.isActive)}
                    >
                        {row.original.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                )
            },
            {
                header: 'Last Login',
                accessorKey: 'lastLoginAt',
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                        {row.original.lastLoginAt ? formatDate(row.original.lastLoginAt) : 'Never'}
                    </div>
                )
            },
            {
                header: 'Created',
                accessorKey: 'createdAt',
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                        {formatDate(row.original.createdAt)}
                    </div>
                )
            }
        ]

        if (isSystemUser) {
            baseColumns.push({
                header: () => <div className="text-right">Actions</div>,
                id: 'actions',
                enableSorting: false,
                maxSize: 100,
                cell: ({ row }) => (
                    <div className="flex justify-end">
                        <ActionDropdown user={row.original} />
                    </div>
                )
            })
        }

        return baseColumns
    }, [ActionDropdown, getRoleBadgeClass, getStatusBadgeClass, isSystemUser])

    const handlePaginationChange = useCallback((page: number) => {
        setFilters(prev => ({ ...prev, page }))
    }, [])

    const handleSelectChange = useCallback((pageSize: number) => {
        setFilters(prev => ({ ...prev, page: 1, pageSize }))
    }, [])

    return (
        <>
            <Card className="p-6">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                Users ({totalItems})
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Manage user accounts, roles, and permissions
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            {/* Search Box */}
                            <div className="relative">
                                <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                <Input
                                    ref={searchInputRef}
                                    placeholder="Search users..."
                                    value={searchInput}
                                    onChange={(e) => handleSearchInputChange(e.target.value)}
                                    onFocus={handleSearchFocus}
                                    onBlur={handleSearchBlur}
                                    className="pl-9 pr-4 py-2 w-64"
                                />
                            </div>
                        </div>
                    </div>

                    {/* DataTable */}
                    <DataTable
                        columns={columns}
                        data={users}
                        loading={isLoading}
                        noData={users.length === 0 && !isLoading}
                        pagingData={{
                            total: totalItems,
                            pageIndex: filters.page,
                            pageSize: filters.pageSize,
                        }}
                        onPaginationChange={handlePaginationChange}
                        onSelectChange={handleSelectChange}
                        customNoDataIcon={
                            <div className="text-center py-12">
                                <HiUser className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                    No users found
                                </h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Try adjusting your filters or add a new user
                                </p>
                            </div>
                        }
                    />
                </div>
            </Card>

            {/* Edit User Modal */}
            <EditUserModal
                isOpen={editModalOpen}
                onClose={handleCloseEditModal}
                user={selectedUser}
                onSuccess={() => {
                    // Optionally refresh data or show success message
                    console.log('User updated successfully')
                }}
            />

            {/* Delete User Modal */}
            <DeleteUserModal
                isOpen={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                user={userToDelete}
                loading={deleteUserMutation.isPending}
            />
        </>
    )
}

export default UserTable
