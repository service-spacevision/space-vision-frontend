'use client'

import VesselPermissionManager from './_components/VesselPermissionManager'
import Container from '@/components/shared/Container'

const MikrotikPermissionPage = () => {
    return (
        <Container>
            <div className="mb-8">
                <h3 className="mb-2">Mikrotik Permissions</h3>
                <p className="text-gray-500">Manage vessel permissions for different roles</p>
            </div>
            <div className="mt-6">
                <VesselPermissionManager />
            </div>
        </Container>
    )
}

export default MikrotikPermissionPage
