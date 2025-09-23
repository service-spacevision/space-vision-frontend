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

// Mock data based on the API response structure
const mockPermissions: Permission[] = [
    {
        id: 75,
        name: "com_vessel_status_chart_view",
        resource: "vessel status",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "component",
        description: "Permission to view vessel status chart",
        createdAt: "2025-09-22T23:50:49.296Z",
        updatedAt: "2025-09-22T23:50:49.296Z"
    },
    {
        id: 74,
        name: "com_vessel_status_table_view",
        resource: "vessel status",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "component",
        description: "Permission to view vessel status table component",
        createdAt: "2025-09-22T23:49:33.770Z",
        updatedAt: "2025-09-22T23:49:33.770Z"
    },
    {
        id: 71,
        name: "nav_user_overview",
        resource: "user_overview",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for user overview",
        createdAt: "2025-09-22T23:12:45.160Z",
        updatedAt: "2025-09-22T23:12:45.160Z"
    },
    {
        id: 70,
        name: "nav_vessel_status",
        resource: "vessel_status",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for vessel status",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    },
    {
        id: 69,
        name: "nav_dashboard_analytic",
        resource: "dashboard_analytic",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for dashboard analytics",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    },
    {
        id: 68,
        name: "platform.userManagement.overview",
        resource: "user_management",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for user management overview",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    },
    {
        id: 67,
        name: "nav_platform_user_management_role_management",
        resource: "role_management",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for role management",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    },
    {
        id: 66,
        name: "platform.vesselManagement.vesselOverview",
        resource: "vessel_overview",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for vessel overview",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    },
    {
        id: 65,
        name: "nav_platform_access_control_permission_management",
        resource: "permission_management",
        action: "view",
        scope: "organization",
        section: "organization",
        category: "navigation",
        description: "Permission for permission management",
        createdAt: "2025-09-22T22:59:58.516Z",
        updatedAt: "2025-09-22T22:59:58.516Z"
    }
]

class PermissionService {
    /**
     * Get user permissions by ID
     * @param userId - The user ID to fetch permissions for
     * @returns Promise<PermissionResponse>
     */
    static async getPermissionsByUserId(userId?: string): Promise<PermissionResponse> {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // In real implementation, this would make an API call with userId
        // For now, return mock data regardless of userId
        console.log('Fetching permissions for user:', userId)
        
        // Return mock data
        return {
            success: true,
            data: mockPermissions
        }
    }

    /**
     * Check if user has a specific permission
     * @param permissions - Array of user permissions
     * @param permissionName - The permission name to check
     * @returns boolean
     */
    static hasPermission(permissions: Permission[], permissionName: string): boolean {
        return permissions.some(permission => permission.name === permissionName)
    }

    /**
     * Get navigation permissions only (category: 'navigation')
     * @param permissions - Array of user permissions
     * @returns Permission[]
     */
    static getNavigationPermissions(permissions: Permission[]): Permission[] {
        return permissions.filter(permission => permission.category === 'navigation')
    }

    /**
     * Get component permissions only (category: 'component')
     * @param permissions - Array of user permissions
     * @returns Permission[]
     */
    static getComponentPermissions(permissions: Permission[]): Permission[] {
        return permissions.filter(permission => permission.category === 'component')
    }
}

export default PermissionService