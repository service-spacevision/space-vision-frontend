"use client"

import ApiService from '@/services/ApiService'
import type { 
    GeneratePinRequest,
    GeneratePinResponse,
    GetPinsResponse,
    GetPinsParams,
    MikrotikVesselsResponse,
    MikrotikProfilesAndServersResponse
} from '../types'

export async function apiGeneratePins(
    data: GeneratePinRequest
): Promise<GeneratePinResponse> {
    return ApiService.fetchDataWithAxios<GeneratePinResponse, GeneratePinRequest>({
        url: '/api/pin-management/generate',
        method: 'post',
        data,
    })
}

export async function apiGetAllPins(params?: GetPinsParams): Promise<GetPinsResponse> {
    const queryParams = new URLSearchParams()
    
    if (params?.page) {
        queryParams.append('page', params.page.toString())
    }
    if (params?.pageSize) {
        queryParams.append('pageSize', params.pageSize.toString())
    }
    if (params?.access_type) {
        queryParams.append('type', params.access_type)
    }
    if (params?.vessel_id) {
        queryParams.append('vessel_id', params.vessel_id.toString())
    }
    if (params?.username) {
        queryParams.append('username', params.username)
    }
    if (params?.vessel_name) {
        queryParams.append('vessel_name', params.vessel_name)
    }
    // if (params?.generated_by) {
    //     queryParams.append('generated_by', params.generated_by)
    // }
    
    const url = `/api/pin-management/pins${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    
    return ApiService.fetchDataWithAxios<GetPinsResponse>({
        url,
        method: 'get',
    })
}

export async function apiGetMikrotikVessels(): Promise<MikrotikVesselsResponse> {
    return ApiService.fetchDataWithAxios<MikrotikVesselsResponse>({
        url: '/api/mikrotik-vessels?all=true',
        method: 'get',
    })
}

export async function apiGetMikrotikProfilesAndServers(vesselId: number): Promise<MikrotikProfilesAndServersResponse> {
    return ApiService.fetchDataWithAxios<MikrotikProfilesAndServersResponse>({
        url: `/api/mikrotik-vessels/profiles-and-servers?vesselId=${vesselId}`,
        method: 'get',
    })
}
