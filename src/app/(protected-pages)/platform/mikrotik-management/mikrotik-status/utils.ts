import type { MikroTikUsageData, VesselOption } from './types'

export const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 MB'
    const mb = bytes
    return `${mb.toLocaleString()} MB`
}

export const formatUptime = (uptime: string): string => {
    // Parse uptime format like "1h35m58s" or "28m27s"
    return uptime
}

export const getUsageColor = (percentage: number): string => {
    if (percentage >= 90) return 'text-red-600 dark:text-red-400'
    if (percentage >= 70) return 'text-yellow-600 dark:text-yellow-400'
    if (percentage >= 50) return 'text-blue-600 dark:text-blue-400'
    return 'text-green-600 dark:text-green-400'
}

export const getUsageBadgeColor = (percentage: number | string): string => {
    const numPercentage = typeof percentage === 'string' ? parseFloat(percentage) : percentage
    if (numPercentage >= 90) return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
    if (numPercentage >= 70) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    if (numPercentage >= 50) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
}

// Helper function to convert API response mode to internal mode
export const convertModeToApi = (mode: 'This Session' | 'All Time'): 'current-session' | 'all-time' => {
    return mode === 'This Session' ? 'current-session' : 'all-time'
}

// Helper function to format percentage from string
export const formatPercentage = (percentage: string): string => {
    const num = parseFloat(percentage)
    return num.toFixed(1)
}

export const generateMockUsageData = (): MikroTikUsageData[] => [
    {
        id: 1,
        vesselName: 'Mock Vessel',
        vesselId: 1,
        username: 'unjc',
        ip: '10.1.1.101',
        mac: '4E:29:B7:5F:6F:95',
        uptime: '1h35m58s',
        rxMb: 492,
        txMb: 25,
        totalAllowedMb: 25600,
        percentageUsed: '2.0',
        lastUpdated: new Date().toISOString()
    },
    {
        id: 2,
        vesselName: 'Mock Vessel',
        vesselId: 1,
        username: 'mbbm',
        ip: '10.1.1.102',
        mac: 'B2:C3:52:99:06:76',
        uptime: '1h35m59s',
        rxMb: 483,
        txMb: 26,
        totalAllowedMb: 30720,
        percentageUsed: '1.7',
        lastUpdated: new Date().toISOString()
    },
    {
        id: 3,
        vesselName: 'Mock Vessel',
        vesselId: 1,
        username: 'mwka',
        ip: '10.1.1.103',
        mac: '4E:29:B7:5F:6F:96',
        uptime: '1h40m12s',
        rxMb: 152,
        txMb: 76,
        totalAllowedMb: 7680,
        percentageUsed: '3.0',
        lastUpdated: new Date().toISOString()
    },
    {
        id: 4,
        vesselName: 'Mock Vessel',
        vesselId: 1,
        username: 'pfcb',
        ip: '10.1.1.104',
        mac: 'B2:C3:52:99:06:77',
        uptime: '1h21m22s',
        rxMb: 203,
        txMb: 15,
        totalAllowedMb: 30720,
        percentageUsed: '0.7',
        lastUpdated: new Date().toISOString()
    }
]

export const generateMockVesselOptions = (): VesselOption[] => [
    { value: '', label: 'Select Vessel' },
    { value: 'gas-concept', label: 'Gas Concept' },
    { value: 'sea-falcon', label: 'Sea Falcon' },
    { value: 'ocean-breeze', label: 'Ocean Breeze' },
    { value: 'maritime-explorer', label: 'Maritime Explorer' },
    { value: 'blue-horizon', label: 'Blue Horizon' }
]
