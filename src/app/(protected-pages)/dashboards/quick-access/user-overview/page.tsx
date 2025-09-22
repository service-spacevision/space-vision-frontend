'use client'

import { Button, Card } from '@/components/ui'
import { UserFilters, AddUserModal } from './_components'
import { useAdminPanelStore } from './_store'
import { HiPlus } from 'react-icons/hi'

export default function Page() {
    const { openAddModal } = useAdminPanelStore()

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

            {/* Modals */}
            <AddUserModal />
        </div>
    )
}
