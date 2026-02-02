'use client'

import { Select } from '@/components/ui'
import type { Role } from '../types'

interface RoleOption {
    value: string
    label: string
}

interface RoleSelectorProps {
    roles: Role[]
    selectedRole: string
    onRoleChange: (roleId: string) => void
    loading?: boolean
}

const RoleSelector = ({ 
    roles, 
    selectedRole, 
    onRoleChange, 
    loading = false 
}: RoleSelectorProps) => {
    const roleOptions: RoleOption[] = roles.map(role => ({
        value: role.id.toString(),
        label: role.displayName || role.name,
    }))

    const selectedOption = roleOptions.find(option => option.value === selectedRole) || null

    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                Select Role:
            </label>
            <Select<RoleOption>
                placeholder="Choose a role..."
                value={selectedOption}
                options={roleOptions}
                onChange={(option) => onRoleChange(option?.value || '')}
                className="min-w-[200px]"
                isDisabled={loading}
                isLoading={loading}
                size="md"
            />
        </div>
    )
}

export default RoleSelector