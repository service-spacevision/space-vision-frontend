"use client"

import ApiService from './ApiService'
import type { 
    StarlinkUsageResponse, 
    StarlinkUsageParams,
    KitDataResponse,
    KitDataParams 
} from '@/app/(protected-pages)/dashboards/quick-access/vessel-status/types'

export async function apiGetStarlinkUsage(
    params: StarlinkUsageParams = {}
): Promise<StarlinkUsageResponse> {
    return ApiService.fetchDataWithAxios<StarlinkUsageResponse>({
        url: '/api/starlink-usage/',
        method: 'get',
        params,
    })
}

export async function apiGetStarlinkKitData(
    params: KitDataParams = {}
): Promise<KitDataResponse> {
    return ApiService.fetchDataWithAxios<KitDataResponse>({
        url: '/api/starlink-usage/kit-data',
        method: 'get',
        params,
    })
}
