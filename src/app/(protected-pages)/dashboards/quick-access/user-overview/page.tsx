'use client'

import { Button } from '@/components/ui'
import { UserTable, AddUserModal } from './_components'
import { useAdminPanelStore } from './_store'
import { HiPlus } from 'react-icons/hi'
import { useComponentPermission } from '@/hooks/usePermissions'

export default function Page() {
    const { openAddModal } = useAdminPanelStore()
     // Always call permission hooks first and in the same order
    const { hasPermission: canAddUser, isLoading: addUserPermissionLoading } = useComponentPermission('comp_dashboard_quick_access_user_overview_add_new_user')

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-base to-blue-medium rounded-xl p-6 text-white">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            User Management
                        </h1>
                        <p className="text-blue-100 mt-2">
                            Manage user accounts, roles, and permissions across your organization
                        </p>
                    </div>
                    {addUserPermissionLoading ? (
                        <div className="w-full md:w-auto bg-gray-200 text-gray-400 rounded-md h-10 animate-pulse"></div>
                    ) : (
                        canAddUser && (
                            <Button
                                variant="solid"
                                icon={<HiPlus />}
                                onClick={openAddModal}
                                className="w-full md:w-auto bg-white text-blue-600 hover:bg-blue-50 border-0"
                            >
                                Add New User
                            </Button>
                        )
                    )}
                </div>
            </div>

            {/* User Table */}
            <UserTable />

            {/* Modals */}
            <AddUserModal />
        </div>
    )
}
