import type { GroupFilterOptions } from './types'

// Default filter values
export const defaultFilters: GroupFilterOptions = {
    search: '',
    page: 1,
    pageSize: 10,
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