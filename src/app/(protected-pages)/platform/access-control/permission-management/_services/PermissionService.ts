import ApiService from '@/services/ApiService'

export interface Permission {
    id: number
    name: string
    resource: string
    action: string
    scope: string
    category: string
    section: string
    description: string
    createdAt: string
    updatedAt: string
}

export interface CreatePermissionRequest {
    name: string
    resource: string
    action: string
    scope: string
    category: string
    section: string
    description: string
}

export interface UpdatePermissionRequest extends CreatePermissionRequest {
    id: number
}

export interface GetPermissionsResponse {
    success: boolean
    data: Permission[]
    pagination: {
        total: number
        currentPage: number
        pageSize: number
    }
}

export interface GetPermissionsParams {
    name?: string
    resource?: string
    action?: string
    scope?: string
    category?: string
    section?: string
    currentPage?: number
    pageSize?: number
}

class PermissionService {
    /**
     * Get all permissions with optional filtering
     */
    async getPermissions(params?: GetPermissionsParams): Promise<GetPermissionsResponse> {
        const response = await ApiService.fetchDataWithAxios<GetPermissionsResponse>({
            url: '/api/permissions/',
            method: 'GET',
            params,
        })
        return response
    }

    /**
     * Get a single permission by ID
     */
    async getPermissionById(id: number): Promise<{ success: boolean; data: Permission }> {
        const response = await ApiService.fetchDataWithAxios<{ success: boolean; data: Permission }>({
            url: `/api/permissions/${id}`,
            method: 'GET',
        })
        return response
    }

    /**
     * Create a new permission
     */
    async createPermission(data: CreatePermissionRequest): Promise<{ success: boolean; data: Permission }> {
        const response = await ApiService.fetchDataWithAxios<{ success: boolean; data: Permission }>({
            url: '/api/permissions/',
            method: 'POST',
            data: data as unknown as Record<string, unknown>,
        })
        return response
    }

    /**
     * Update an existing permission
     */
    async updatePermission(data: UpdatePermissionRequest): Promise<{ success: boolean; data: Permission }> {
        const { id, ...updateData } = data
        const response = await ApiService.fetchDataWithAxios<{ success: boolean; data: Permission }>({
            url: `/api/permissions/update?id=${id}`,
            method: 'PUT',
            data: updateData as unknown as Record<string, unknown>,
        })
        return response
    }

    /**
     * Delete a permission
     */
    async deletePermission(id: number): Promise<{ success: boolean; message: string }> {
        const response = await ApiService.fetchDataWithAxios<{ success: boolean; message: string }>({
            url: `/api/permissions/delete?id=${id}`,
            method: 'DELETE',
        })
        return response
    }
}

const permissionService = new PermissionService()
export default permissionService