import type { VesselGroup, GroupFilterOptions } from './types'

// Default filter values
export const defaultFilters: GroupFilterOptions = {
    search: '',
    status: 'all',
    sortBy: 'name',
    sortOrder: 'asc',
    page: 1,
    pageSize: 10,
}

// Filter groups based on filter criteria
export function filterGroups(groups: VesselGroup[], filters: GroupFilterOptions): VesselGroup[] {
    let filteredGroups = [...groups]

    // Search filter
    if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        filteredGroups = filteredGroups.filter(group => {
            const groupName = group.name || group.groupName || ''
            return (
                groupName.toLowerCase().includes(searchLower) ||
                group.description?.toLowerCase().includes(searchLower) ||
                group.manager?.toLowerCase().includes(searchLower) ||
                group.location?.toLowerCase().includes(searchLower)
            )
        })
    }

    // Status filter
    if (filters.status && filters.status !== 'all') {
        filteredGroups = filteredGroups.filter(group => group.status === filters.status)
    }

    // Sort groups
    filteredGroups.sort((a, b) => {
        let aValue: string | number | Date
        let bValue: string | number | Date

        switch (filters.sortBy) {
            case 'name':
                aValue = (a.name || a.groupName || '').toLowerCase()
                bValue = (b.name || b.groupName || '').toLowerCase()
                break
            case 'vesselCount':
                aValue = a.vesselCount
                bValue = b.vesselCount
                break
            case 'createdAt':
                aValue = new Date(a.createdAt)
                bValue = new Date(b.createdAt)
                break
            case 'lastActivity':
                aValue = a.lastActivity ? new Date(a.lastActivity) : new Date(0)
                bValue = b.lastActivity ? new Date(b.lastActivity) : new Date(0)
                break
            default:
                aValue = (a.name || a.groupName || '').toLowerCase()
                bValue = (b.name || b.groupName || '').toLowerCase()
        }

        if (aValue < bValue) return filters.sortOrder === 'asc' ? -1 : 1
        if (aValue > bValue) return filters.sortOrder === 'asc' ? 1 : -1
        return 0
    })

    return filteredGroups
}

// Paginate groups
export function paginateGroups(groups: VesselGroup[], page: number, pageSize: number) {
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    return groups.slice(startIndex, endIndex)
}

// Format data usage
export function formatDataUsage(usage: number): string {
    if (usage >= 1000) {
        return `${(usage / 1000).toFixed(1)} TB`
    }
    return `${usage.toFixed(1)} GB`
}

// Get status color
export function getStatusColor(status: string): string {
    switch (status) {
        case 'active':
            return 'emerald'
        case 'inactive':
            return 'red'
        default:
            return 'slate'
    }
}

// Calculate group statistics
export function calculateGroupStats(groups: VesselGroup[]) {
    if (!groups || groups.length === 0) {
        return {
            totalGroups: 0,
            activeGroups: 0,
            inactiveGroups: 0,
            totalVessels: 0,
            averageVesselsPerGroup: 0
        }
    }

    const totalGroups = groups.length
    const activeGroups = groups.filter(g => g?.status === 'active').length
    const inactiveGroups = groups.filter(g => g?.status === 'inactive').length
    const totalVessels = groups.reduce((sum, g) => sum + (g?.vesselCount || 0), 0)
    const averageVesselsPerGroup = totalGroups > 0 ? totalVessels / totalGroups : 0

    return {
        totalGroups,
        activeGroups,
        inactiveGroups,
        totalVessels,
        averageVesselsPerGroup: Math.round(averageVesselsPerGroup * 10) / 10
    }
}