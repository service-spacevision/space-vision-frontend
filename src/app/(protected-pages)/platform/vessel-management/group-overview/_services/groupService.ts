"use client"

import ApiService from '@/services/ApiService'
import type { 
    CreateVesselGroupRequest,
    CreateVesselGroupResponse,
    GetVesselGroupsResponse,
    GetVesselGroupsParams,
    GetGroupedVesselsResponse,
    GetGroupedVesselsParams
} from '../types'

export async function apiCreateVesselGroup(
    data: CreateVesselGroupRequest
): Promise<CreateVesselGroupResponse> {
    return ApiService.fetchDataWithAxios<CreateVesselGroupResponse, CreateVesselGroupRequest>({
        url: '/api/vessel-groups/',
        method: 'post',
        data,
    })
}

export async function apiGetVesselGroups(
    params: GetVesselGroupsParams = {}
): Promise<GetVesselGroupsResponse> {
    return ApiService.fetchDataWithAxios<GetVesselGroupsResponse>({
        url: '/api/vessel-groups/',
        method: 'get',
        params,
    })
}

export async function apiGetAllVesselGroups(): Promise<GetVesselGroupsResponse> {
    return ApiService.fetchDataWithAxios<GetVesselGroupsResponse>({
        url: '/api/vessel-groups/',
        method: 'get',
        params: { all: true },
    })
}

export async function apiUpdateVesselGroup(
    id: number,
    data: Partial<CreateVesselGroupRequest>
): Promise<CreateVesselGroupResponse> {
    return ApiService.fetchDataWithAxios<CreateVesselGroupResponse, Partial<CreateVesselGroupRequest>>({
        url: `/api/vessel-groups?id=${id}`,
        method: 'put',
        data,
    })
}

export async function apiDeleteVesselGroup(
    id: number
): Promise<{ success: boolean; message: string }> {
    return ApiService.fetchDataWithAxios<{ success: boolean; message: string }>({
        url: `/api/vessel-groups?groupId=${id}`,
        method: 'delete',
    })
}

export async function apiGetGroupedVessels(
    params: GetGroupedVesselsParams = {}
): Promise<GetGroupedVesselsResponse> {
    return ApiService.fetchDataWithAxios<GetGroupedVesselsResponse>({
        url: '/api/vessels/grouped',
        method: 'get',
        params,
    })
}