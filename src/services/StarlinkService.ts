"use client"

import ApiService from './ApiService'
import type { StarlinkUsageResponse, StarlinkUsageParams } from '@/app/(protected-pages)/dashboards/quick-access/vessel-status/types'

export async function apiGetStarlinkUsage(
    params: StarlinkUsageParams = {}
): Promise<StarlinkUsageResponse> {
    return ApiService.fetchDataWithAxios<StarlinkUsageResponse>({
        url: '/api/starlink-usage/',
        method: 'get',
        params,
    })
}
