import { NavigationTree } from '@/@types/navigation'
import { Permission } from '@/services/PermissionService'

/**
 * Filter navigation items based on user permissions
 * @param navigationItems - Array of navigation items to filter
 * @param permissions - Array of user permissions
 * @returns Filtered navigation items
 */
export function filterNavigationByPermissions(
    navigationItems: NavigationTree[],
    permissions: Permission[]
): NavigationTree[] {
    const permissionNames = permissions.map(p => p.name)

    return navigationItems.map(item => filterNavigationItem(item, permissionNames)).filter(Boolean) as NavigationTree[]
}

/**
 * Recursively filter a single navigation item and its subMenu
 * @param item - Navigation item to filter
 * @param permissionNames - Array of permission names
 * @returns Filtered navigation item or null if no permission
 */
function filterNavigationItem(
    item: NavigationTree,
    permissionNames: string[]
): NavigationTree | null {
    // Check if user has permission for this navigation item
    const hasPermission = permissionNames.includes(item.key)

    // If it's a title type, we need to check if any of its subMenu items are accessible
    if (item.type === 'title') {
        const filteredSubMenu = item.subMenu
            .map(subItem => filterNavigationItem(subItem, permissionNames))
            .filter(Boolean) as NavigationTree[]

        // If no subMenu items are accessible, hide the title
        if (filteredSubMenu.length === 0) {
            return null
        }

        return {
            ...item,
            subMenu: filteredSubMenu
        }
    }

    // If it's a collapse type, filter its subMenu
    if (item.type === 'collapse') {
        const filteredSubMenu = item.subMenu
            .map(subItem => filterNavigationItem(subItem, permissionNames))
            .filter(Boolean) as NavigationTree[]

        // If the collapse item itself has permission OR any of its children have permission
        if (hasPermission || filteredSubMenu.length > 0) {
            return {
                ...item,
                subMenu: filteredSubMenu
            }
        }

        return null
    }

    // For item type, check direct permission
    if (item.type === 'item') {
        if (hasPermission) {
            return item
        }
        return null
    }

    return null
}

/**
 * Check if a navigation item should be visible based on permissions
 * @param itemKey - The navigation item key
 * @param permissions - Array of user permissions
 * @returns boolean indicating if item should be visible
 */
export function hasNavigationPermission(itemKey: string, permissions: Permission[]): boolean {
    return permissions.some(permission => permission.name === itemKey)
}

/**
 * Get all navigation permission names from a navigation config
 * @param navigationItems - Array of navigation items
 * @returns Array of all navigation keys (useful for permission mapping)
 */
export function getAllNavigationKeys(navigationItems: NavigationTree[]): string[] {
    const keys: string[] = []

    function extractKeys(items: NavigationTree[]) {
        items.forEach(item => {
            keys.push(item.key)
            if (item.subMenu && item.subMenu.length > 0) {
                extractKeys(item.subMenu)
            }
        })
    }

    extractKeys(navigationItems)
    return keys
}