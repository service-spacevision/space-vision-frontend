"use client"

import ApiService from '@/services/ApiService'
import type { AnalyticsApiResponse } from '../types'

export async function apiGetAnalytics(): Promise<AnalyticsApiResponse> {
    return ApiService.fetchDataWithAxios<AnalyticsApiResponse>({
        url: '/api/starlink-usage/analytics',
        method: 'get',
    })
}
