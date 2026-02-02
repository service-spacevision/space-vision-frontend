import type { Vessel, VesselFilterOptions } from './types'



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
    name: '',
    vesselsKitNumber: '',
    subscriptionPlan: '',
    groupId: undefined,
    deviceId: '',
    currentPage: 1,
    pageSize: 10,
    // UI-only filters
    status: 'all',
    // Sorting
    sortBy: undefined,
    sortOrder: undefined,
}

export const filterVessels = (vessels: Vessel[], filters: VesselFilterOptions): Vessel[] => {
    return vessels.filter(vessel => {
        // Search filter (name)
        if (filters.name) {
            const searchLower = filters.name.toLowerCase()
            const matches = vessel.name.toLowerCase().includes(searchLower) ||
                           vessel.vesselsKitNumber.toLowerCase().includes(searchLower) ||
                           vessel.groupName.toLowerCase().includes(searchLower) ||
                           vessel.subscriptionPlan.toLowerCase().includes(searchLower)
            if (!matches) return false
        }

        // Status filter (UI only - not sent to API)
        if (filters.status && filters.status !== 'all' && vessel.status !== filters.status) {
            return false
        }

        // Group filter
        if (filters.groupId && vessel.groupId !== filters.groupId) {
            return false
        }

        // Subscription plan filter (UI only - not sent to API)
        if (filters.subscriptionPlan && filters.subscriptionPlan !== 'all' && vessel.subscriptionPlan !== filters.subscriptionPlan) {
            return false
        }

        return true
    })
}

export const paginateVessels = (vessels: Vessel[], page: number, pageSize: number) => {
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    return vessels.slice(startIndex, endIndex)
}
