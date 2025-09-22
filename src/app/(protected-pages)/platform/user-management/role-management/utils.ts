// Utility functions for role management

export const formatPermissionName = (name: string): string => {
    return name
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

export const formatRoleName = (name: string): string => {
    return name
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

export const getPermissionBadgeColor = (category: string): string => {
    switch (category.toLowerCase()) {
        case 'api':
            return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
        case 'ui':
            return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
        case 'admin':
            return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'
        default:
            return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300'
    }
}