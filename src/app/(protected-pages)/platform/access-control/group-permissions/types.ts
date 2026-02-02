export interface Role {
    id: number
    name: string
    displayName: string
    description: string
    isActive: boolean
    isSystem: boolean
    created_by: number | null
    organizationName: string | null
    forbiddenVesselGroups: number[] | null
    createdAt: string
    updatedAt: string
}

export interface Group {
    id: string
    name: string
    description?: string
    enabled: boolean
}

export interface GroupPermission {
    roleId: string
    groupIds: string[]
}

export interface ApiResponse<T> {
    data: T
    success: boolean
    message?: string
}

// Group Access Types
export interface GroupAccess {
    id: number
    groupName: string
    createdAt: string
    updatedAt: string
    isAllowed: number // 1 for allowed, 0 for not allowed
}

export interface UpdateGroupAccessRequest {
    groupIds: number[]
}

// API Response Types
export interface GetUserRolesResponse {
    success: boolean
    message: string
    data: Role[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

export interface GetGroupAccessResponse {
    success: boolean
    message: string
    data: GroupAccess[]
}

export interface UpdateGroupAccessResponse {
    success: boolean
    message: string
}