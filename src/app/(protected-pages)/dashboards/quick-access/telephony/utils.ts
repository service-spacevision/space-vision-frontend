import { TelephonyDID, TelephonyFilters, TelephonyStatus } from './types'

export const formatDate = (dateString: string): string => {
    try {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        })
    } catch {
        return dateString
    }
}

export const getDIDStatus = (did: TelephonyDID): TelephonyStatus => {
    if (did.terminated) return 'terminated'
    if (did.blocked) return 'blocked'
    return 'active'
}

export const getStatusColor = (status: TelephonyStatus): string => {
    switch (status) {
        case 'active':
            return 'bg-emerald-100 text-emerald-700 border-emerald-200'
        case 'blocked':
            return 'bg-amber-100 text-amber-700 border-amber-200'
        case 'terminated':
            return 'bg-red-100 text-red-700 border-red-200'
        default:
            return 'bg-gray-100 text-gray-700 border-gray-200'
    }
}

export const filterTelephonyData = (
    data: TelephonyDID[],
    filters: TelephonyFilters
): TelephonyDID[] => {
    return data.filter((item) => {
        // Search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            const matchesSearch =
                item.number.toLowerCase().includes(searchLower) ||
                item.description.toLowerCase().includes(searchLower)
            if (!matchesSearch) return false
        }

        // Status filter
        if (filters.status !== 'all') {
            const status = getDIDStatus(item)
            if (status !== filters.status) return false
        }

        // Channel type filter
        if (filters.channelType !== 'all') {
            const hasIncluded = item.includedChannels !== 'None'
            const hasDedicated = item.dedicatedChannels !== 'None'
            
            switch (filters.channelType) {
                case 'included':
                    if (!hasIncluded) return false
                    break
                case 'dedicated':
                    if (!hasDedicated) return false
                    break
                case 'none':
                    if (hasIncluded || hasDedicated) return false
                    break
            }
        }

        // Date range filter
        if (filters.dateRange[0] && filters.dateRange[1]) {
            const itemDate = new Date(item.created)
            const startDate = filters.dateRange[0]
            const endDate = filters.dateRange[1]
            
            if (itemDate < startDate || itemDate > endDate) return false
        }

        return true
    })
}

export const sortTelephonyData = (
    data: TelephonyDID[],
    field: keyof TelephonyDID,
    direction: 'asc' | 'desc'
): TelephonyDID[] => {
    return [...data].sort((a, b) => {
        const aValue: string | number | boolean = a[field]
        const bValue: string | number | boolean = b[field]

        // Handle date fields
        if (field === 'created' || field === 'expires') {
            const aTime = new Date(aValue as string).getTime()
            const bTime = new Date(bValue as string).getTime()
            if (aTime < bTime) return direction === 'asc' ? -1 : 1
            if (aTime > bTime) return direction === 'asc' ? 1 : -1
            return 0
        }

        // Handle boolean fields
        if (typeof aValue === 'boolean' && typeof bValue === 'boolean') {
            const aNum = aValue ? 1 : 0
            const bNum = bValue ? 1 : 0
            if (aNum < bNum) return direction === 'asc' ? -1 : 1
            if (aNum > bNum) return direction === 'asc' ? 1 : -1
            return 0
        }

        // Handle string comparison
        if (typeof aValue === 'string' && typeof bValue === 'string') {
            const aLower = aValue.toLowerCase()
            const bLower = bValue.toLowerCase()
            if (aLower < bLower) return direction === 'asc' ? -1 : 1
            if (aLower > bLower) return direction === 'asc' ? 1 : -1
            return 0
        }

        // Handle number comparison
        if (typeof aValue === 'number' && typeof bValue === 'number') {
            if (aValue < bValue) return direction === 'asc' ? -1 : 1
            if (aValue > bValue) return direction === 'asc' ? 1 : -1
            return 0
        }

        return 0
    })
}

// Mock data for demonstration
export const mockTelephonyData: TelephonyDID[] = [
    {
        id: '1',
        number: '12563888171',
        description: 'Canny Caroline - KVH',
        created: '2025-04-05T11:46:56.000Z',
        expires: '2025-06-05T11:47:00.448Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '2',
        number: '12564551043',
        description: 'Elcano - Oceanic',
        created: '2025-04-17T08:53:17.000Z',
        expires: '2025-06-17T08:54:00.366Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '3',
        number: '12564551035',
        description: 'Mount - Alex Marine',
        created: '2025-04-11T10:42:05.000Z',
        expires: '2025-06-11T10:43:00.450Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '4',
        number: '12564551045',
        description: 'Scaller - Qing Hai',
        created: '2025-04-18T13:40:35.000Z',
        expires: '2025-06-18T13:41:00.251Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '5',
        number: '12564551046',
        description: 'Serene Ingrid - Almabrouk',
        created: '2025-04-21T09:56:07.000Z',
        expires: '2025-06-21T09:57:00.200Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '6',
        number: '31106690422',
        description: 'Space Vision - Assad',
        created: '2025-03-28T08:17:15.000Z',
        expires: '2025-05-28T11:02:18.441Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '7',
        number: '31106690611',
        description: 'Space Vision - Naveera',
        created: '2025-04-13T08:29:03.000Z',
        expires: '2025-06-13T08:30:00.545Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '8',
        number: '13159612492',
        description: 'Space Vision - Outband',
        created: '2025-03-04T08:35:47.000Z',
        expires: '2025-05-04T08:36:00.413Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: true,
        terminated: false,
    },
    {
        id: '9',
        number: '31108906557',
        description: 'Space Vision - Yogesh',
        created: '2025-04-13T08:29:03.000Z',
        expires: '2025-06-13T08:30:00.545Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: false,
    },
    {
        id: '10',
        number: '12563888180',
        description: 'Tornado',
        created: '2025-05-13T12:50:12.000Z',
        expires: '2025-06-13T12:51:00.295Z',
        includedChannels: 'None',
        dedicatedChannels: 'None',
        blocked: false,
        terminated: true,
    },
]