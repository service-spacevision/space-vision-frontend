"use client"

import ApiService from '@/services/ApiService'
import type { 
    GetVesselsParams,
    GetVesselsResponse,
    AddVesselFormData
} from '../types'

export async function apiGetVessels(
    params: GetVesselsParams = {}
): Promise<GetVesselsResponse> {
    // Clean up undefined values
    const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([_, value]) => value !== undefined && value !== '')
    )
    
    return ApiService.fetchDataWithAxios<GetVesselsResponse>({
        url: '/api/vessels/',
        method: 'get',
        params: cleanParams,
    })
}

export async function apiCreateVessel(
    data: AddVesselFormData
): Promise<{ success: boolean; message: string; data: any }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message: string; data: any }, AddVesselFormData>({
        url: '/api/vessels/',
        method: 'post',
        data,
    })
}

export async function apiUpdateVessel(
    id: number,
    data: Partial<AddVesselFormData>
): Promise<{ success: boolean; message: string; data: any }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message: string; data: any }, Partial<AddVesselFormData>>({
        url: `/api/vessels/${id}`,
        method: 'put',
        data,
    })
}

export async function apiDeleteVessel(
    id: number
): Promise<{ success: boolean; message: string }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message: string }>({
        url: `/api/vessels/${id}`,
        method: 'delete',
    })
}