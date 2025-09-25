'use client'

import { Button } from '@/components/ui'
import { UserTable, AddUserModal } from './_components'
import { useAdminPanelStore } from './_store'
import { HiPlus } from 'react-icons/hi'

export default function Page() {
    const { openAddModal } = useAdminPanelStore()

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

            {/* User Table */}
            <UserTable />

            {/* Modals */}
            <AddUserModal />
        </div>
    )
}
