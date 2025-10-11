import ApiService from '@/services/ApiService'
import { 
    MikrotikVessel,
    CreateMikrotikVesselRequest,
    UpdateMikrotikVesselRequest,
    GetMikrotikVesselsParams,
    GetMikrotikVesselsResponse
} from '../types'

// Get all Mikrotik vessels with filtering and pagination
export const apiGetMikrotikVessels = async (params: GetMikrotikVesselsParams = {}): Promise<GetMikrotikVesselsResponse> => {
    const searchParams = new URLSearchParams()
    
    if (params.vesselName) searchParams.append('vesselName', params.vesselName)
    if (params.routerIp) searchParams.append('routerIp', params.routerIp)
    if (params.currentPage) searchParams.append('currentPage', params.currentPage.toString())
    if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString())

    const queryString = searchParams.toString()
    const url = `/api/mikrotik-vessels${queryString ? `?${queryString}` : ''}`

    const response = await ApiService.fetchDataWithAxios<GetMikrotikVesselsResponse>({
        url,
        method: 'GET',
    })
    return response
}

// Create new Mikrotik vessel
export interface CreateMikrotikVesselResponse {
    success: boolean
    message: string
    data?: MikrotikVessel
}

export const apiCreateMikrotikVessel = async (vesselData: CreateMikrotikVesselRequest): Promise<CreateMikrotikVesselResponse> => {
    const response = await ApiService.fetchDataWithAxios<CreateMikrotikVesselResponse, CreateMikrotikVesselRequest>({
        url: '/api/mikrotik-vessels',
        method: 'POST',
        data: vesselData,
    })
    return response
}

// Update Mikrotik vessel by vesselName
export interface UpdateMikrotikVesselResponse {
    success: boolean
    message: string
    data?: MikrotikVessel
}

export const apiUpdateMikrotikVessel = async (vesselName: string, vesselData: UpdateMikrotikVesselRequest): Promise<UpdateMikrotikVesselResponse> => {
    const response = await ApiService.fetchDataWithAxios<UpdateMikrotikVesselResponse, UpdateMikrotikVesselRequest>({
        url: `/api/mikrotik-vessels?vesselName=${encodeURIComponent(vesselName)}`,
        method: 'PUT',
        data: vesselData,
    })
    return response
}

// Delete Mikrotik vessel by vesselName
export interface DeleteMikrotikVesselResponse {
    success: boolean
    message: string
}

export const apiDeleteMikrotikVessel = async (vesselName: string): Promise<DeleteMikrotikVesselResponse> => {
    const response = await ApiService.fetchDataWithAxios<DeleteMikrotikVesselResponse>({
        url: `/api/mikrotik-vessels?vesselName=${encodeURIComponent(vesselName)}`,
        method: 'DELETE',
    })
    return response
}