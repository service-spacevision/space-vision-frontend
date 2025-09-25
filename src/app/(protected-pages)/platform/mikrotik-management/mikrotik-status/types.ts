export interface MikroTikUsageData {
    id: number
    vesselName: string
    vesselId: number
    username: string
    ip: string
    mac: string
    uptime: string
    rxMb: number
    txMb: number
    totalAllowedMb: number
    percentageUsed: string
    lastUpdated: string
}

export interface VesselOption {
    value: string
    label: string
}

export interface MikroTikStatusState {
    selectedVessel: string
    showStatus: boolean
    loading: boolean
    error: string | null
    usageData: MikroTikUsageData[]
    mode: 'This Session' | 'All Time'
}

export interface MikroTikStatusFilters {
    selectedVessel: string
    mode: 'This Session' | 'All Time'
}

// API Types
export interface MikroTikStatusParams {
    vesselId?: number
    mode?: 'current-session' | 'all-time'
    currentPage?: number
    pageSize?: number
    username?: string
}

export interface MikroTikStatusResponse {
    success: boolean
    data: MikroTikUsageData[]
    pagination: {
        total: number
        currentPage: number
        pageSize: number
        totalPages: number
    }
}

// MikroTik Vessels API Types
export interface MikroTikVessel {
    id: number
    vesselName: string
    routerIp: string
    apiPort: number
    createdAt: string
    updatedAt: string
}

export interface MikroTikVesselsParams {
    all?: boolean
    page?: number
    pageSize?: number
}

export interface MikroTikVesselsResponse {
    success: boolean
    message: string
    data: MikroTikVessel[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}
