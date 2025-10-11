export interface Permission {
    id: number
    name: string
    resource: string
    action: string
    scope: string
    section: string
    category: string
    description: string
    createdAt: string
    updatedAt: string
}

export interface PermissionResponse {
    success: boolean
    data: Permission[]
}

class PermissionService {
    /**
     * Check if user has a specific permission
     * @param permissions - Array of user permission strings
     * @param permissionName - The permission name to check
     * @returns boolean
     */
    static hasPermission(permissions: string[], permissionName: string): boolean {
        return permissions.includes(permissionName)
    }

    /**
     * Check if user has any of the specified permissions
     * @param permissions - Array of user permission strings
     * @param permissionNames - Array of permission names to check
     * @returns boolean
     */
    static hasAnyPermission(permissions: string[], permissionNames: string[]): boolean {
        return permissionNames.some(permission => permissions.includes(permission))
    }

    /**
     * Check if user has all of the specified permissions
     * @param permissions - Array of user permission strings
     * @param permissionNames - Array of permission names to check
     * @returns boolean
     */
    static hasAllPermissions(permissions: string[], permissionNames: string[]): boolean {
        return permissionNames.every(permission => permissions.includes(permission))
    }

    /**
     * Filter permissions by category
     * @param permissions - Array of user permission strings
     * @param category - The category to filter by (e.g., 'nav_', 'com_')
     * @returns string[]
     */
    static filterPermissionsByCategory(permissions: string[], category: string): string[] {
        return permissions.filter(permission => permission.startsWith(category))
    }
}

export default PermissionService