import type { Vessel, VesselFilterOptions } from './types'

export const formatDate = (dateString: string): string => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date)
}

export const formatUsage = (usage: number): string => {
    if (usage >= 1000) {
        return `${(usage / 1000).toFixed(1)}TB`
    }
    return `${usage.toFixed(1)}GB`
}

export const getStatusColor = (status: Vessel['status']): string => {
    switch (status) {
        case 'active':
            return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
        case 'inactive':
            return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
        case 'maintenance':
            return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
        default:
            return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
}

export const getStatusLabel = (status: Vessel['status']): string => {
    switch (status) {
        case 'active':
            return 'Active'
        case 'inactive':
            return 'Inactive'
        case 'maintenance':
            return 'Maintenance'
        default:
            return 'Unknown'
    }
}

export const defaultFilters: VesselFilterOptions = {
    search: '',
    status: 'all',
    group: 'all',
    subscriptionPlan: 'all',
    dateRange: 'all',
    startDate: null,
    endDate: null,
    page: 1,
    pageSize: 10,
}

export const filterVessels = (vessels: Vessel[], filters: VesselFilterOptions): Vessel[] => {
    return vessels.filter(vessel => {
        // Search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            const matches = vessel.vesselName.toLowerCase().includes(searchLower) ||
                           vessel.kitpNumber.toLowerCase().includes(searchLower)
            if (!matches) return false
        }

        // Status filter
        if (filters.status !== 'all' && vessel.status !== filters.status) {
            return false
        }

        // Group filter
        if (filters.group !== 'all' && vessel.group !== filters.group) {
            return false
        }

        // Subscription plan filter
        if (filters.subscriptionPlan !== 'all' && vessel.subscriptionPlan !== filters.subscriptionPlan) {
            return false
        }

        // Date range filter
        if (filters.startDate && filters.endDate) {
            const vesselDate = new Date(vessel.createdAt)
            if (vesselDate < filters.startDate || vesselDate > filters.endDate) {
                return false
            }
        }

        return true
    })
}

export const paginateVessels = (vessels: Vessel[], page: number, pageSize: number) => {
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    return vessels.slice(startIndex, endIndex)
}
