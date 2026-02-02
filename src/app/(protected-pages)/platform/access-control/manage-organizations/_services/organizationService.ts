"use client"

import ApiService from '@/services/ApiService'

// Types for Organization API
export interface Organization {
    id: number
    name: string
    permittedVesselGroups: number[]
    createdAt: string
    updatedAt: string
    // Optional fields that might exist in other contexts
    description?: string
    logo?: string
    subscription_id?: string | null
    parent_org_name?: string | null
}

export interface CreateOrganizationRequest {
    name: string
    description: string
    logo?: string
    subscription_id: string
    parent_org_name: string
}

export interface CreateOrganizationResponse {
    success: boolean
    message: string
    data: Organization
}

export interface GetOrganizationsParams {
    currentPage?: number
    pageSize?: number
    search?: string
    all?: boolean
}

export interface GetOrganizationsResponse {
    success: boolean
    data: Organization[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

export interface UpdateOrganizationRequest {
    name: string // Organization name used for identifying which org to update
    description?: string
    logo?: string
    permittedVesselGroups?: number[]
}

export interface UpdateOrganizationResponse {
    success: boolean
    message: string
    data: Organization
}

export interface DeleteOrganizationResponse {
    success: boolean
    message: string
}

// API Methods
export async function apiCreateOrganization(
    data: CreateOrganizationRequest
): Promise<CreateOrganizationResponse> {
    return ApiService.fetchDataWithAxios<CreateOrganizationResponse, CreateOrganizationRequest>({
        url: '/api/organizations/',
        method: 'post',
        data,
    })
}

export async function apiGetOrganizations(
    params: GetOrganizationsParams = {}
): Promise<GetOrganizationsResponse> {
    // If all=true, don't send currentPage and pageSize
    const cleanParams: Record<string, string | number | boolean> = {}
    
    if (params.all) {
        cleanParams.all = true
        if (params.search) cleanParams.search = params.search
    } else {
        if (params.currentPage !== undefined) cleanParams.currentPage = params.currentPage
        if (params.pageSize !== undefined) cleanParams.pageSize = params.pageSize
        if (params.search) cleanParams.search = params.search
    }
    
    return ApiService.fetchDataWithAxios<GetOrganizationsResponse>({
        url: '/api/organizations/',
        method: 'get',
        params: cleanParams,
    })
}

export async function apiGetAllOrganizations(): Promise<GetOrganizationsResponse> {
    return ApiService.fetchDataWithAxios<GetOrganizationsResponse>({
        url: '/api/organizations/',
        method: 'get',
        params: { all: true },
    })
}

export async function apiGetOrganization(
    name: string
): Promise<{ success: boolean; message: string; data: Organization }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message: string; data: Organization }>({
        url: `/api/organizations/by-name?name=${name}`,
        method: 'get',
    })
}

export async function apiUpdateOrganization(
    data: UpdateOrganizationRequest
): Promise<UpdateOrganizationResponse> {
    const { name, ...updateData } = data
    return ApiService.fetchDataWithAxios<UpdateOrganizationResponse, Omit<UpdateOrganizationRequest, 'name'>>({
        url: `/api/organizations/update?name=${name}`,
        method: 'put',
        data: updateData,
    })
}

export async function apiDeleteOrganization(
    id: number
): Promise<DeleteOrganizationResponse> {
    return ApiService.fetchDataWithAxios<DeleteOrganizationResponse>({
        url: `/api/organizations/${id}`,
        method: 'delete',
    })
}