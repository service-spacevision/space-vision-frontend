// API Response Types
export interface StarlinkUsageItem {
    id: number
    dateKey: string
    kitNumber: string
    vesselName: string | null
    mobilePriorityGb: number
    standardGb: number
    chargebeeSubscriptionId: string
    usageLimitGB: number | null
    publicIP_Enabled: boolean | null
    createdAt: string | null
    updatedAt: string | null
}

export interface StarlinkUsageResponse {
    success: boolean
    message: string
    data: StarlinkUsageItem[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

export interface StarlinkUsageParams {
    page?: number
    pageSize?: number
    dateKey?: string
    kitNumber?: string
    vesselName?: string
}

// Kit Data API Types
export interface KitDataSeries {
    name: string
    data: number[]
}

export interface KitDataItem {
    id: number
    vessel_name: string
    group_name: string
    vesselkit_number: string
    startDate: number
    endDate: number
    totalPriorityGB: number
    totalStandardGB: number
    currentMonthUsage: number
    chargebeeSubscriptionId: string
    usageLimitGB: number | null
    subscription_plan: string | null
    publicIP_Enabled: boolean | null
    createdAt: string | null
    updatedAt: string | null
    combinedGB: number
    series: KitDataSeries[]
    range: string[]
}

export interface KitDataResponse {
    success: boolean
    message: string
    data: KitDataItem[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

export interface KitDataParams {
    startDate?: string
    endDate?: string
    kitNumber?: string
    currentPage?: number
    pageSize?: number
}

// Transformed Data Types (for UI)
export interface VesselData {
    vessel: string
    kitpNumber: string
    totalPriorityGB: number
    totalStandardGB: number
    combinedGB: number
}

export interface FilterOptions {
    dateRange: string
    vessel: string
    group: string
    startDate?: Date | null
    endDate?: Date | null
    page?: number
    pageSize?: number
    search?: string
}

export interface UsageData {
    period: string
    usage: number
    date?: string
}

// Chart data for vessel time-series usage
export interface VesselChartData {
    vessel: string
    kitpNumber: string
    totalPriorityGB: number
    totalStandardGB: number
    combinedGB: number
    prioritySeries: { x: string; y: number }[]
    standardSeries: { x: string; y: number }[]
    dateRange: string[]
}