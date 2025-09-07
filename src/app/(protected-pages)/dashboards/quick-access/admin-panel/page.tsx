'use client'

import { useEffect } from 'react'
import { Button, Card } from '@/components/ui'
import { UserFilters, UserTable, AddUserModal, EditRoleModal, ChangePasswordModal } from './_components'
import { useAdminPanelStore } from './_store'
import { HiPlus, HiUsers, HiCheckCircle, HiShieldCheck, HiExclamationCircle } from 'react-icons/hi'

export default function Page() {
    const { 
        filteredUsers, 
        users,
        openAddModal, 
        fetchUsers, 
        error 
    } = useAdminPanelStore()

    useEffect(() => {
        fetchUsers()
    }, [fetchUsers])

    const stats = [
        {
            title: 'Total Users',
            value: users.length,
            icon: HiUsers,
            color: 'bg-blue-500',
            lightBg: 'bg-blue-50 dark:bg-blue-900/20',
            lightText: 'text-blue-700 dark:text-blue-300'
        },
        {
            title: 'Active Users',
            value: users.filter(u => u.isActive).length,
            icon: HiCheckCircle,
            color: 'bg-green-500',
            lightBg: 'bg-green-50 dark:bg-green-900/20',
            lightText: 'text-green-700 dark:text-green-300'
        },
        {
            title: 'Admin Users',
            value: users.filter(u => u.role === 'admin').length,
            icon: HiShieldCheck,
            color: 'bg-red-500',
            lightBg: 'bg-red-50 dark:bg-red-900/20',
            lightText: 'text-red-700 dark:text-red-300'
        },
        {
            title: 'Inactive Users',
            value: users.filter(u => !u.isActive).length,
            icon: HiExclamationCircle,
            color: 'bg-gray-500',
            lightBg: 'bg-gray-50 dark:bg-gray-900/20',
            lightText: 'text-gray-700 dark:text-gray-300'
        }
    ]

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">
                            User Management
                        </h1>
                        <p className="text-blue-100 mt-2">
                            Manage user accounts, roles, and permissions across your organization
                        </p>
                    </div>
                    <Button
                        variant="solid"
                        icon={<HiPlus />}
                        onClick={openAddModal}
                        className="w-full md:w-auto bg-white text-blue-600 hover:bg-blue-50 border-0"
                    >
                        Add New User
                    </Button>
                </div>
            </div>

            {/* Error Display */}
            {error && (
                <Card className="p-4 bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800">
                    <div className="flex items-center">
                        <HiExclamationCircle className="h-5 w-5 text-red-500 mr-2" />
                        <p className="text-red-600 dark:text-red-400">{error}</p>
                    </div>
                </Card>
            )}

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center">
                            <div className={`p-3 rounded-lg ${stat.lightBg} mr-4`}>
                                <stat.icon className={`h-6 w-6 ${stat.lightText}`} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                    {stat.title}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Filters */}
            <Card className="p-0 overflow-hidden">
                <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Filter Users
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Use filters to find specific users in your organization
                    </p>
                </div>
                <div className="p-6">
                    <UserFilters />
                </div>
            </Card>

            {/* User Table */}
            <Card className="p-0 overflow-hidden">
                <div className="bg-gray-50 dark:bg-gray-700 px-6 py-4 border-b border-gray-200 dark:border-gray-600">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Users ({filteredUsers.length})
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Manage user accounts and permissions
                            </p>
                        </div>
                    </div>
                </div>
                <UserTable />
            </Card>

            {/* Modals */}
            <AddUserModal />
            <EditRoleModal />
            <ChangePasswordModal />
        </div>
    )
}
