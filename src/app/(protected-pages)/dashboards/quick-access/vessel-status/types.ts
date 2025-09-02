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
}

export interface UsageData {
    period: string
    usage: number
    date?: string
}