export interface MikrotikVessel {
    id: number
    vesselName: string
    routerIp: string
    apiPort: number
    createdAt: string
    updatedAt: string
}

export interface CreateMikrotikVesselRequest {
    vesselName: string
    routerIp: string
    apiPort: number
}

export interface UpdateMikrotikVesselRequest {
    vesselName?: string
    routerIp?: string
    apiPort?: number
}

export interface GetMikrotikVesselsParams {
    vesselName?: string
    routerIp?: string
    currentPage?: number
    pageSize?: number
}

export interface GetMikrotikVesselsResponse {
    success: boolean
    message: string
    data: MikrotikVessel[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

export interface MikrotikVesselFilters {
    page: number
    pageSize: number
    vesselName?: string
    routerIp?: string
}