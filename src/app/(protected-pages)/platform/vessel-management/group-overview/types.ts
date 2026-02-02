export interface VesselGroup {
    id: number
    groupName: string
    name: string
    vesselCount: number
    status: 'active' | 'inactive'
    createdAt: string
    updatedAt: string
    activeVessels: number
    inactiveVessels: number
    maintenanceVessels: number
    totalDataUsage: number // in GB
    lastActivity?: string
    isActive: boolean // Whether the group is active or not
}

export interface GroupFilterOptions {
    search: string
    page: number
    pageSize: number
}

export interface AddGroupFormData {
    name: string
}

// API Types
export interface CreateVesselGroupRequest {
    groupName: string
    isActive?: boolean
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
    currentPage?: number
    pageSize?: number
    groupName?: string
    search?: string
    all?: boolean
}

export interface GroupTableData {
    groups: VesselGroup[]
    total: number
    page: number
    pageSize: number
    loading: boolean
}

// New types for grouped vessels
export interface Vessel {
    id: number
    vesselsKitNumber: string
    name: string
    subscriptionPlan: string
    groupId: number
    deviceId: number | null
    createdAt: string
    updatedAt: string
}

export interface GroupWithVessels {
    id: number
    groupName: string
    createdAt: string
    updatedAt: string
    vessels: Vessel[]
}

export interface GetGroupedVesselsResponse {
    success: boolean
    message: string
    data: GroupWithVessels[]
    pagination: {
        currentPage: number
        pageSize: number
        totalItems: number
        totalPages: number
    }
}

export interface GetGroupedVesselsParams {
    search?: string
    groupId?: number
    currentPage?: number
    pageSize?: number
}