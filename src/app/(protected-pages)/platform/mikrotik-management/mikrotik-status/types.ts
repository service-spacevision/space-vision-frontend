export interface MikroTikUsageData {
    username: string
    uptime: string
    upload: number // MB
    download: number // MB
    totalUsed: number // MB
    totalAllowed: number // MB
    percentageUsed: number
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
