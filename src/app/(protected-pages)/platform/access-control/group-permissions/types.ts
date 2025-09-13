export interface Role {
    id: string
    name: string
    description?: string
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