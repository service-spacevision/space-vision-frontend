"use client"

import ApiService from '@/services/ApiService'
import type { 
    ApiResponse,
    Permission, 
    VesselGroup, 
    Role, 
    CreateRoleRequest,
    UpdateRoleRequest 
} from '../types'

export async function apiGetPermissions(
    all: boolean = true
): Promise<ApiResponse<Permission[]>> {
    return ApiService.fetchDataWithAxios<ApiResponse<Permission[]>>({
        url: '/api/permissions/',
        method: 'get',
        params: all ? { all: true } : {},
    })
}

export async function apiGetVesselGroups(
    all: boolean = true
): Promise<ApiResponse<VesselGroup[]>> {
    return ApiService.fetchDataWithAxios<ApiResponse<VesselGroup[]>>({
        url: '/api/vessel-groups/',
        method: 'get',
        params: all ? { all: true } : {},
    })
}

export async function apiGetRoles(): Promise<ApiResponse<Role[]>> {
    return ApiService.fetchDataWithAxios<ApiResponse<Role[]>>({
        url: '/api/user-roles/',
        method: 'get',
    })
}

export async function apiCreateRole(
    roleData: CreateRoleRequest
): Promise<ApiResponse<Role>> {
    return ApiService.fetchDataWithAxios<ApiResponse<Role>, CreateRoleRequest>({
        url: '/api/user-roles/',
        method: 'post',
        data: roleData,
    })
}

export async function apiGetRole(
    id: number
): Promise<ApiResponse<Role>> {
    return ApiService.fetchDataWithAxios<ApiResponse<Role>>({
        url: `/api/user-roles/by-id?id=${id}`,
        method: 'get',
    })
}

export async function apiUpdateRole(
    id: number,
    roleData: UpdateRoleRequest
): Promise<ApiResponse<Role>> {
    return ApiService.fetchDataWithAxios<ApiResponse<Role>, UpdateRoleRequest>({
        url: `/api/user-roles/update?id=${id}`,
        method: 'put',
        data: roleData,
    })
}

export async function apiDeleteRole(
    id: number
): Promise<ApiResponse<void>> {
    return ApiService.fetchDataWithAxios<ApiResponse<void>>({
        url: `/api/user-roles/delete?id=${id}`,
        method: 'delete',
    })
}