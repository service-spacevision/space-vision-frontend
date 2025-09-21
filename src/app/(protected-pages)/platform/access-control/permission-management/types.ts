// Re-export from service for convenience
export type {
    Permission,
    CreatePermissionRequest,
    UpdatePermissionRequest,
    GetPermissionsParams,
    GetPermissionsResponse
} from './_services/PermissionService'

import type { Permission } from './_services/PermissionService'

export interface PermissionFilterOptions {
    name?: string
    resource?: string
    action?: string
    scope?: string
    category?: string
    section?: string
    currentPage: number
    pageSize: number
}

export interface PermissionTableData {
    permissions: Permission[]
    total: number
    page: number
    pageSize: number
    loading: boolean
}