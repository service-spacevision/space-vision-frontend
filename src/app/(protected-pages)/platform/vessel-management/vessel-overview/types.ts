export interface Vessel {
    id: string
    vesselName: string
    kitpNumber: string
    subscriptionPlan: string
    group: string
    status: 'active' | 'inactive' | 'maintenance'
    location?: string
    lastActivity?: string
    totalUsage?: number
    createdAt: string
    updatedAt: string
}

export interface VesselFilterOptions {
    search: string
    status: string
    group: string
    subscriptionPlan: string
    dateRange: string
    startDate?: Date | null
    endDate?: Date | null
    page: number
    pageSize: number
}

export interface VesselTableData {
    vessels: Vessel[]
    total: number
    page: number
    pageSize: number
    loading: boolean
}

export interface AddVesselFormData {
    vesselName: string
    kitpNumber: string
    subscriptionPlan: string
    group: string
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
