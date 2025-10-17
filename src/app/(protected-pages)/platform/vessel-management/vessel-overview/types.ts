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
    deviceId?: string
}

export interface UpdateVesselFormData {
    vesselsKitNumber: string
    name: string
    subscriptionPlan: string
    groupId: number
    deviceId: string
    isActive?: boolean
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
