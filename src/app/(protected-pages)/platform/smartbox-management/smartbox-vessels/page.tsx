'use client'

import { Button } from '@/components/ui'
import { MikrotikVesselsTable, AddMikrotikVesselModal, EditMikrotikVesselModal } from './_components'
import { useMikrotikVesselsStore } from './_store'
import { HiPlus } from 'react-icons/hi'
import { useComponentPermission } from '@/hooks/usePermissions'

export default function MikrotikVesselsPage() {
    const { openAddModal } = useMikrotikVesselsStore()

         // Always call permission hooks first and in the same order
    const { hasPermission: canAddMikrotikVessel, isLoading: addMikrotikVesselPermissionLoading } = useComponentPermission('comp_platform_mikrotik_management_mikrotik_vessels_add_vessel')

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-base to-blue-medium rounded-xl p-6 text-white">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Smartbox Vessels Management
                        </h1>
                        <p className="text-blue-100 mt-2">
                            Manage Smartbox router configurations and API connections for your vessels
                        </p>
                    </div>
                    {addMikrotikVesselPermissionLoading ? (
                        <div className="w-full md:w-auto bg-gray-200 text-gray-400 rounded-md h-10 animate-pulse"></div>
                    ) : (
                        canAddMikrotikVessel && (
                            <Button
                                variant="solid"
                                icon={<HiPlus />}
                                onClick={openAddModal}
                                className="w-full md:w-auto bg-white text-blue-600 hover:bg-blue-50 border-0"
                            >
                                Add New Vessel
                            </Button>
                        )
                    )}
                </div>
            </div>

            {/* Mikrotik Vessels Table */}
            <MikrotikVesselsTable />

            {/* Modals */}
            <AddMikrotikVesselModal />
            <EditMikrotikVesselModal />
        </div>
    )
}