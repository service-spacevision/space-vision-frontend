"use client"

import ApiService from '@/services/ApiService'
import type { 
    GeneratePinRequest,
    GeneratePinResponse,
    GetPinsResponse,
    GetPinsParams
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
    
    const url = `/api/pin-management/pins${queryParams.toString() ? `?${queryParams.toString()}` : ''}`
    
    return ApiService.fetchDataWithAxios<GetPinsResponse>({
        url,
        method: 'get',
    })
}
