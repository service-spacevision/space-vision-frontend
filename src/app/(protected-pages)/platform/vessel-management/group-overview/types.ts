export interface VesselGroup {
    id: number
    groupName: string
    name: string
    description?: string
    vesselCount: number
    status: 'active' | 'inactive'
    createdAt: string
    updatedAt: string
    activeVessels: number
    inactiveVessels: number
    maintenanceVessels: number
    totalDataUsage: number // in GB
    lastActivity?: string
    manager?: string
    location?: string
}

export interface GroupFilterOptions {
    search: string
    status: string
    sortBy: 'name' | 'vesselCount' | 'createdAt' | 'lastActivity'
    sortOrder: 'asc' | 'desc'
    page: number
    pageSize: number
}

export interface AddGroupFormData {
    name: string
    description?: string
    manager?: string
    location?: string
}

// API Types
export interface CreateVesselGroupRequest {
    groupName: string
}

export interface CreateVesselGroupResponse {
    success: boolean
    data: {
        id: number
        groupName: string
        createdAt: string
        updatedAt: string
    }
    message: string
}

export interface GetVesselGroupsResponse {
    success: boolean
    data: VesselGroup[]
    message: string
    pagination?: {
        page: number
        pageSize: number
        total: number
        totalPages: number
    }
}

export interface GetVesselGroupsParams {
    page?: number
    pageSize?: number
    search?: string
    status?: string
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
}

export interface GroupStats {
    totalGroups: number
    activeGroups: number
    inactiveGroups: number
    totalVessels: number
    averageVesselsPerGroup: number
}

export interface GroupTableData {
    groups: VesselGroup[]
    total: number
    page: number
    pageSize: number
    loading: boolean
}