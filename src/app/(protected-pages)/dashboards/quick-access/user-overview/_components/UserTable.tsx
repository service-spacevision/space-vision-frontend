'use client'

import { Table, Button, Dropdown } from '@/components/ui'
import { useAdminPanelStore } from '../_store'
import { HiDotsVertical, HiPencil, HiKey, HiTrash, HiEye } from 'react-icons/hi'
import type { User, UserRole } from '../types'

const UserTable = () => {
    const { 
        filteredUsers, 
        updateUser, 
        deleteUser, 
        openEditRoleModal,
        openChangePasswordModal,
        isLoading 
    } = useAdminPanelStore()

    const getRoleBadgeClass = (role: UserRole) => {
        switch (role) {
            case 'admin':
                return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300 border border-red-200 dark:border-red-800'
            case 'dmt':
                return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800'
            case 'team':
                return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border border-green-200 dark:border-green-800'
            default:
                return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300 border border-gray-200 dark:border-gray-800'
        }
    }

    const getStatusBadgeClass = (isActive: boolean) => {
        return isActive 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border border-green-200 dark:border-green-800'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300 border border-gray-200 dark:border-gray-800'
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    const handleStatusToggle = async (user: User) => {
        await updateUser({ id: user.id, isActive: !user.isActive })
    }

    const handleDeleteUser = async (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            await deleteUser(userId)
        }
    }

    const getActionDropdownItems = (user: User) => [
        {
            value: 'edit-role',
            label: 'Change Role',
            icon: <HiPencil className="mr-2" />,
            onClick: () => openEditRoleModal(user),
        },
        {
            value: 'change-password',
            label: 'Change Password',
            icon: <HiKey className="mr-2" />,
            onClick: () => openChangePasswordModal(user),
        },
        {
            value: 'toggle-status',
            label: user.isActive ? 'Deactivate User' : 'Activate User',
            icon: <HiEye className="mr-2" />,
            onClick: () => handleStatusToggle(user),
        },
        {
            value: 'delete',
            label: 'Delete User',
            icon: <HiTrash className="mr-2" />,
            onClick: () => handleDeleteUser(user.id),
            className: 'text-red-600 hover:text-red-700 hover:bg-red-50',
        },
    ]

    if (isLoading) {
        return (
            <div className="flex items-center justify-center p-12">
                <div className="flex flex-col items-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
                    <p className="text-gray-500 dark:text-gray-400">Loading users...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <Table hoverable>
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="text-left p-6 font-semibold text-gray-900 dark:text-white text-sm">Email</th>
                            <th className="text-left p-6 font-semibold text-gray-900 dark:text-white text-sm">Role</th>
                            <th className="text-left p-6 font-semibold text-gray-900 dark:text-white text-sm">Status</th>
                            <th className="text-left p-6 font-semibold text-gray-900 dark:text-white text-sm">Created</th>
                            <th className="text-left p-6 font-semibold text-gray-900 dark:text-white text-sm">Updated</th>
                            <th className="text-right p-6 font-semibold text-gray-900 dark:text-white text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {filteredUsers.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center p-12">
                                    <div className="flex flex-col items-center">
                                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                                            <HiEye className="w-8 h-8 text-gray-400" />
                                        </div>
                                        <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">No users found</p>
                                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Try adjusting your filters or add a new user</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="p-6">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                                                {user.email.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900 dark:text-white">
                                                    {user.email}
                                                </div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                                    ID: {user.id}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleBadgeClass(user.role)}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(user.isActive)}`}>
                                            <span className={`w-2 h-2 rounded-full mr-2 ${user.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="p-6 text-gray-600 dark:text-gray-400 text-sm">
                                        {formatDate(user.createdAt)}
                                    </td>
                                    <td className="p-6 text-gray-600 dark:text-gray-400 text-sm">
                                        {formatDate(user.updatedAt)}
                                    </td>
                                    <td className="p-6 text-right">
                                        <Dropdown
                                            placement="bottom-end"
                                            renderTitle={
                                                <Button
                                                    variant="plain"
                                                    size="sm"
                                                    icon={<HiDotsVertical />}
                                                    className="hover:bg-gray-100 dark:hover:bg-gray-600"
                                                />
                                            }
                                        >
                                            {getActionDropdownItems(user).map((item) => (
                                                <Dropdown.Item
                                                    key={item.value}
                                                    eventKey={item.value}
                                                    onSelect={item.onClick}
                                                    className={`flex items-center ${item.className || 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                                                >
                                                    {item.icon}
                                                    {item.label}
                                                </Dropdown.Item>
                                            ))}
                                        </Dropdown>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </Table>
            </div>
        </div>
    )
}

export default UserTable
