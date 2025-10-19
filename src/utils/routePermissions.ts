import { NavigationTree } from '@/@types/navigation'
import { NAV_ITEM_TYPE_ITEM } from '@/constants/navigation.constant'

/**
 * Find the first accessible route based on user permissions
 * @param navigationItems - Array of navigation items
 * @param permissions - Array of user permission strings (navigation_permissions)
 * @returns The path of the first accessible route or null if none found
 */
export function getFirstAccessibleRoute(
    navigationItems: NavigationTree[],
    permissions: string[]
): string | null {
    for (const item of navigationItems) {
        // Check if this is a navigable item (has a path and is of type 'item')
        if (item.type === NAV_ITEM_TYPE_ITEM && item.path) {
            // Check if user has permission for this item
            if (permissions.includes(item.key)) {
                return item.path
            }
        }

        // Recursively check subMenu items
        if (item.subMenu && item.subMenu.length > 0) {
            const foundPath = getFirstAccessibleRoute(item.subMenu, permissions)
            if (foundPath) {
                return foundPath
            }
        }
    }

    return null
}

/**
 * Check if user has access to a specific route
 * @param routeKey - The navigation key for the route
 * @param permissions - Array of user permission strings
 * @returns boolean indicating if user has access
 */
export function hasRouteAccess(routeKey: string, permissions: string[]): boolean {
    return permissions.includes(routeKey)
}

/**
 * Find all accessible routes for a user
 * @param navigationItems - Array of navigation items
 * @param permissions - Array of user permission strings
 * @returns Array of accessible route paths
 */
export function getAllAccessibleRoutes(
    navigationItems: NavigationTree[],
    permissions: string[]
): string[] {
    const accessibleRoutes: string[] = []

    function extractAccessibleRoutes(items: NavigationTree[]) {
        items.forEach(item => {
            // If it's an item with a path and user has permission
            if (item.type === NAV_ITEM_TYPE_ITEM && item.path && permissions.includes(item.key)) {
                accessibleRoutes.push(item.path)
            }

            // Recursively check subMenu
            if (item.subMenu && item.subMenu.length > 0) {
                extractAccessibleRoutes(item.subMenu)
            }
        })
    }

    extractAccessibleRoutes(navigationItems)
    return accessibleRoutes
}

/**
 * Get the navigation key from a route path
 * @param navigationItems - Array of navigation items
 * @param path - The route path to find
 * @returns The navigation key or null if not found
 */
export function getNavigationKeyFromPath(
    navigationItems: NavigationTree[],
    path: string
): string | null {
    // Normalize paths for comparison (remove trailing slashes)
    const normalizedPath = path.endsWith('/') ? path.slice(0, -1) : path
    
    for (const item of navigationItems) {
        // Also normalize the item path
        const itemPath = item.path?.endsWith('/') ? item.path.slice(0, -1) : item.path
        
        // Check for exact path match
        if (itemPath === normalizedPath) {
            return item.key
        }
        
        // Check if path starts with item path (for nested routes)
        // Only if itemPath is not empty or undefined
        if (itemPath && normalizedPath.startsWith(itemPath + '/')) {
            return item.key
        }

        // Recursively check subMenu
        if (item.subMenu && item.subMenu.length > 0) {
            const foundKey = getNavigationKeyFromPath(item.subMenu, normalizedPath)
            if (foundKey) {
                return foundKey
            }
        }
    }

    return null
}
