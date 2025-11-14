"use client"

import type { 
    CrewLoginResponse
} from '@/app/(protected-pages)/platform/crew-management/crew-login/types'
import ApiService from '@/services/ApiService'

export interface CrewLoginRequest {
    username: string
    password: string
}

export async function apiCrewLogin(data: CrewLoginRequest): Promise<CrewLoginResponse> {
    return ApiService.fetchDataWithAxios<CrewLoginResponse, CrewLoginRequest>({
        url: '/api/mikrotik-usage/crew-login/system',
        method: 'POST',
        data,
    })
}