"use client"


import type { 
    MikroTikStatusResponse, 
    MikroTikStatusParams,
    MikroTikVesselsResponse,
    MikroTikVesselsParams
} from '@/app/(protected-pages)/platform/mikrotik-management/mikrotik-status/types'
import ApiService from '@/services/ApiService'

export async function apiGetMikrotikStatus(
    params: MikroTikStatusParams = {}
): Promise<MikroTikStatusResponse> {
    return ApiService.fetchDataWithAxios<MikroTikStatusResponse>({
        url: '/api/mikrotik-usage/vessel',
        method: 'get',
        params,
    })
}

export async function apiGetMikrotikVessels(
    params: MikroTikVesselsParams = {}
): Promise<MikroTikVesselsResponse> {
    return ApiService.fetchDataWithAxios<MikroTikVesselsResponse>({
        url: '/api/mikrotik-vessels/',
        method: 'get',
        params,
    })
}

// Vessel Management
export interface AddMikrotikVesselRequest {
    vesselName: string
    routerIp: string
    apiPort: number
}

export interface MikrotikVessel {
    id: string
    vesselName: string
    routerIp: string
    apiPort: number
    status: 'active' | 'inactive'
    createdAt: string
    updatedAt?: string
}

export interface AddMikrotikVesselResponse {
    success: boolean
    message: string
    data?: MikrotikVessel
}

export async function apiAddMikrotikVessel(data: AddMikrotikVesselRequest): Promise<AddMikrotikVesselResponse> {
    return ApiService.fetchDataWithAxios<AddMikrotikVesselResponse, AddMikrotikVesselRequest>({
        url: '/api/mikrotik-vessels/',
        method: 'post',
        data,
    })
}

export interface UpdateMikrotikVesselRequest {
    vesselName?: string
    routerIp?: string
    apiPort?: number
    status?: 'active' | 'inactive'
}

export async function apiUpdateMikrotikVessel(
    vesselId: string, 
    data: UpdateMikrotikVesselRequest
): Promise<AddMikrotikVesselResponse> {
    return ApiService.fetchDataWithAxios<AddMikrotikVesselResponse, UpdateMikrotikVesselRequest>({
        url: `/api/mikrotik-vessels/${vesselId}`,
        method: 'patch',
        data,
    })
}

export async function apiDeleteMikrotikVessel(vesselId: string): Promise<{ success: boolean; message?: string }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message?: string }>({
        url: `/api/mikrotik-vessels/${vesselId}`,
        method: 'delete',
    })
}