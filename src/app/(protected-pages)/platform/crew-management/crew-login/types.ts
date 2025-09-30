export interface CrewLoginFormData {
    username: string
    password: string
}

export interface CrewLoginPageProps {
    className?: string
}

export interface CrewSession {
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

export interface CrewAllTimeUsage extends Omit<CrewSession, 'ip' | 'mac'> {
    createdAt: string
    updatedAt: string
}

export interface RouterInfo {
    ip: string
    port: number
    mikrotikUserName: string
}

export interface CrewLoginResponse {
    success: boolean
    data: {
        vesselId: number
        vesselName: string
        currentSession: CrewSession[]
        allTime: CrewAllTimeUsage[]
        routerInfo: RouterInfo
    }
}
