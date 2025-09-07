export interface TelephonyDID {
    id: string
    number: string
    description: string
    created: string
    expires: string
    includedChannels: string
    dedicatedChannels: string
    blocked: boolean
    terminated: boolean
}

export interface TelephonyFilters {
    search: string
    status: 'all' | 'active' | 'blocked' | 'terminated'
    dateRange: [Date | null, Date | null]
    channelType: 'all' | 'included' | 'dedicated' | 'none'
}

export interface TelephonyTableProps {
    data: TelephonyDID[]
    loading?: boolean
    onFilter?: (filters: TelephonyFilters) => void
    onSort?: (field: keyof TelephonyDID, direction: 'asc' | 'desc') => void
}

export type TelephonyStatus = 'active' | 'blocked' | 'terminated'