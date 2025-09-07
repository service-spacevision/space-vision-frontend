"use client"

import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import { apiGetStarlinkUsage, apiGetStarlinkKitData } from '@/services/StarlinkService'
import type { 
    StarlinkUsageParams, 
    KitDataParams 
} from '@/app/(protected-pages)/dashboards/quick-access/vessel-status/types'

// Query Keys
export const starlinkKeys = {
    all: ['starlink'] as const,
    usage: () => [...starlinkKeys.all, 'usage'] as const,
    usageList: (params: StarlinkUsageParams) => [...starlinkKeys.usage(), 'list', params] as const,
    kitData: () => [...starlinkKeys.all, 'kit-data'] as const,
    kitDataList: (params: KitDataParams) => [...starlinkKeys.kitData(), 'list', params] as const,
}

// Main Starlink Usage Query - handles all use cases
export const useStarlinkUsage = (params: StarlinkUsageParams = {}, enabled = true) => {
    return useQuery({
        queryKey: starlinkKeys.usageList(params), // user any uniq key in array can be single or multiple , for example ['starlink']
        queryFn: () => apiGetStarlinkUsage(params),
        enabled,
        /**
         * staleTime : This mean that the data will be considered fresh for 5 minutes
         * gcTime : This mean that the data will be garbage collected after 10 minutes
         */
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Kit Data Query for Charts
export const useStarlinkKitData = (params: KitDataParams = {}, enabled = true) => {
    return useQuery({
        queryKey: starlinkKeys.kitDataList(params),
        queryFn: () => apiGetStarlinkKitData(params),
        enabled,
        staleTime: 1000 * 60 * 5, // 5 minutes 
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Infinite Query for Paginated Data
export const useStarlinkUsageInfinite = (params: Omit<StarlinkUsageParams, 'page'> = {}) => {
    return useInfiniteQuery({
        queryKey: [...starlinkKeys.usage(), 'infinite', params],
        queryFn: ({ pageParam = 1 }) =>
            apiGetStarlinkUsage({ ...params, page: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            const { pagination } = lastPage
            const hasNextPage = pagination.page * pagination.pageSize < pagination.total
            return hasNextPage ? pagination.page + 1 : undefined
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}
