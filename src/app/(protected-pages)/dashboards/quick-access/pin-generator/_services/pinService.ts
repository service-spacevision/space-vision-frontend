"use client"

import ApiService from '@/services/ApiService'
import type { 
    GeneratePinRequest,
    GeneratePinResponse,
    GetPinsResponse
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

export async function apiGetAllPins(): Promise<GetPinsResponse> {
    return ApiService.fetchDataWithAxios<GetPinsResponse>({
        url: '/api/pin-management/pins',
        method: 'get',
    })
}
