export interface Permission {
    id: number
    name: string
    resource: string
    action: string
    scope: string
    section: string
    category: string
    description: string
    createdAt: string
    updatedAt: string
}

export interface VesselGroup {
    id: number
    groupName: string
    createdAt: string
    updatedAt: string
}

export interface Role {
    id: number
    name: string
    displayName: string
    description: string
    isActive: boolean
    isSystem: boolean
    created_by: number | null
    organizationName: string | null
    organization_id: string | null
    permittedVesselGroups: number[]
    permissions: {
        api_permissions: string
        component_permissions: string
        navigation_permissions: string
    } | null
    createdAt: string
    updatedAt: string
}

export interface CreateRoleRequest {
    name: string
    displayName: string
    description: string
    permissions: number[]
    organizationId?: string
    permittedVesselGroups: number[]
}

export interface UpdateRoleRequest {
    displayName: string
    description: string
    isActive: boolean
    permissions: number[]
    permittedVesselGroups: number[]
}

export interface ApiResponse<T> {
    success: boolean
    message?: string
    data: T
}

export interface RoleState {
    roles: Role[]
    permissions: Permission[]
    vesselGroups: VesselGroup[]
    selectedPermissions: number[]
    selectedVesselGroups: number[]
    loading: boolean
    error: string | null
}

export interface RoleFormData {
    name: string
    displayName: string
    description: string
    organizationId: string
}