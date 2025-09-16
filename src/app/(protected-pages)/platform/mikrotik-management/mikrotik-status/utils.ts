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

export const getUsageBadgeColor = (percentage: number): string => {
    if (percentage >= 90) return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
    if (percentage >= 70) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
    if (percentage >= 50) return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
    return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
}

export const generateMockUsageData = (): MikroTikUsageData[] => [
    {
        username: 'unjc',
        uptime: '1h35m58s',
        upload: 25,
        download: 492,
        totalUsed: 517,
        totalAllowed: 25600,
        percentageUsed: 2.0
    },
    {
        username: 'mbbm',
        uptime: '1h35m59s',
        upload: 26,
        download: 483,
        totalUsed: 509,
        totalAllowed: 30720,
        percentageUsed: 1.7
    },
    {
        username: 'mwka',
        uptime: '1h40m12s',
        upload: 76,
        download: 152,
        totalUsed: 228,
        totalAllowed: 7680,
        percentageUsed: 3.0
    },
    {
        username: 'pfcb',
        uptime: '1h21m22s',
        upload: 15,
        download: 203,
        totalUsed: 218,
        totalAllowed: 30720,
        percentageUsed: 0.7
    },
    {
        username: 'grwk',
        uptime: '28m27s',
        upload: 25,
        download: 66,
        totalUsed: 91,
        totalAllowed: 7680,
        percentageUsed: 1.2
    },
    {
        username: 'ztdb',
        uptime: '54m25s',
        upload: 4,
        download: 82,
        totalUsed: 86,
        totalAllowed: 7680,
        percentageUsed: 1.1
    },
    {
        username: 'yqpz',
        uptime: '38m',
        upload: 6,
        download: 77,
        totalUsed: 83,
        totalAllowed: 25600,
        percentageUsed: 0.3
    },
    {
        username: 'rcvy',
        uptime: '1h35m51s',
        upload: 28,
        download: 53,
        totalUsed: 81,
        totalAllowed: 7680,
        percentageUsed: 1.1
    },
    {
        username: 'athk',
        uptime: '5m30s',
        upload: 1,
        download: 17,
        totalUsed: 18,
        totalAllowed: 7680,
        percentageUsed: 0.2
    },
    {
        username: 'hzhm',
        uptime: '1h4m30s',
        upload: 6,
        download: 9,
        totalUsed: 15,
        totalAllowed: 7680,
        percentageUsed: 0.2
    },
    {
        username: 'mfm',
        uptime: '6m23s',
        upload: 1,
        download: 12,
        totalUsed: 13,
        totalAllowed: 7680,
        percentageUsed: 0.2
    },
    {
        username: 'deia',
        uptime: '3m',
        upload: 1,
        download: 6,
        totalUsed: 7,
        totalAllowed: 61440,
        percentageUsed: 0.0
    },
    {
        username: 'kmhm',
        uptime: '1h3m13s',
        upload: 2,
        download: 5,
        totalUsed: 7,
        totalAllowed: 61440,
        percentageUsed: 0.0
    },
    {
        username: 'bttg',
        uptime: '6m47s',
        upload: 0,
        download: 2,
        totalUsed: 2,
        totalAllowed: 7680,
        percentageUsed: 0.0
    },
    {
        username: 'rfsy',
        uptime: '19m33s',
        upload: 0,
        download: 0,
        totalUsed: 0,
        totalAllowed: 7680,
        percentageUsed: 0.0
    },
    {
        username: 'fhdn',
        uptime: '7m16s',
        upload: 0,
        download: 0,
        totalUsed: 0,
        totalAllowed: 7680,
        percentageUsed: 0.0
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
