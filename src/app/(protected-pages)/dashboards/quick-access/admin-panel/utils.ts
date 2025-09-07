import type { User, UserRole, UserFilters } from './types'

/**
 * Filter users based on the provided filters
 */
export const filterUsers = (users: User[], filters: UserFilters): User[] => {
    let filtered = [...users]

    if (filters.role) {
        filtered = filtered.filter(user => user.role === filters.role)
    }

    if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        filtered = filtered.filter(user =>
            user.email.toLowerCase().includes(searchLower)
        )
    }

    if (filters.isActive !== undefined) {
        filtered = filtered.filter(user => user.isActive === filters.isActive)
    }

    return filtered
}

/**
 * Validate email address
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

/**
 * Validate password strength
 */
export const isValidPassword = (password: string): boolean => {
    return password.length >= 6
}

/**
 * Get user role display label
 */
export const getRoleDisplayLabel = (role: UserRole): string => {
    switch (role) {
        case 'admin':
            return 'Administrator'
        case 'team':
            return 'Team Member'
        case 'dmt':
            return 'DMT'
        default:
            return role
    }
}

/**
 * Get role color class for UI components
 */
export const getRoleColorClass = (role: UserRole): string => {
    switch (role) {
        case 'admin':
            return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
        case 'dmt':
            return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
        case 'team':
            return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
        default:
            return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
}

/**
 * Get status color class for UI components
 */
export const getStatusColorClass = (isActive: boolean): string => {
    return isActive 
        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
        : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
}

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
}

/**
 * Generate user stats from user array
 */
export const getUserStats = (users: User[]) => {
    const total = users.length
    const active = users.filter(u => u.isActive).length
    const inactive = total - active
    const adminCount = users.filter(u => u.role === 'admin').length
    const teamCount = users.filter(u => u.role === 'team').length
    const dmtCount = users.filter(u => u.role === 'dmt').length

    return {
        total,
        active,
        inactive,
        adminCount,
        teamCount,
        dmtCount,
    }
}