export interface Vessel {
    id: number
    vesselsKitNumber: string
    name: string
    subscriptionPlan: string
    groupId: number
    deviceId: number | null
    createdAt: string
    updatedAt: string
    groupName: string
    // From API field that determines if vessel is active
    isActive: boolean
    apiPort: number
    routerIp: string
    isMikrotik: boolean
    // Optional fields that might not come from API but used in UI
    status?: 'active' | 'inactive' | 'maintenance'
}

export interface VesselFilterOptions {
    name?: string
    vesselsKitNumber?: string
    subscriptionPlan?: string
    groupId?: number
    deviceId?: string
    currentPage: number
    pageSize: number
    // UI-only filters (not sent to API)
    status?: string
    mikrotikFilter?: 'all' | 'mikrotik' | 'non-mikrotik'
    // Sorting
    sortBy?: string
    sortOrder?: 'asc' | 'desc'
}

export interface VesselTableData {
    vessels: Vessel[]
    total: number
    page: number
    pageSize: number
    loading: boolean
}

export interface AddVesselFormData {
    name: string
    vesselsKitNumber: string
    subscriptionPlan: string
    groupId: number
    isActive: boolean
    deviceId: string
    apiPort: number
    routerIp: string
    isMikrotik: boolean
}

export interface UpdateVesselFormData {
    vesselsKitNumber: string
    name: string
    subscriptionPlan: string
    groupId: number
    isActive: boolean
    deviceId: string
    apiPort: number
    routerIp: string
    isMikrotik: boolean
}

// API Types
export interface GetVesselsParams {
    name?: string
    vesselsKitNumber?: string
    subscriptionPlan?: string
    groupId?: number
    deviceId?: string
    currentPage?: number
    pageSize?: number
    mikrotikFilter?: 'all' | 'mikrotik' | 'non-mikrotik'
}

export interface GetVesselsResponse {
    success: boolean
    message: string
    data: Vessel[]
    pagination: {
        currentPage: number
        pageSize: number
        totalItems: number
        totalPages: number
    }
}

export interface VesselGroup {
    id: string
    name: string
    description?: string
}

export interface SubscriptionPlan {
    id: string
    name: string
    displayName: string
    description?: string
}
