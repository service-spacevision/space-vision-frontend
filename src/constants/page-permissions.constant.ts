/**
 * Page Permission Constants
 * 
 * These constants define navigation permission keys used for page access control.
 * They should match the keys defined in navigation configuration files.
 * 
 * Usage:
 * ```tsx
 * import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'
 * 
 * <PageAccessGuard pageKey={PAGE_PERMISSIONS.DASHBOARD.ANALYTIC}>
 *   <YourContent />
 * </PageAccessGuard>
 * ```
 */

export const PAGE_PERMISSIONS = {
    // Dashboard Pages
    DASHBOARD: {
        ANALYTIC: 'nav_dashboard_analytic',
        QUICK_ACCESS: {
            VESSEL_STATUS: 'nav_vessel_status',
            USER_OVERVIEW: 'nav_user_overview',
        },
    },

    // Platform Pages
    PLATFORM: {
        USER_MANAGEMENT: {
            OVERVIEW: 'nav_platform_user_management_overview',
            ROLE_MANAGEMENT: 'nav_platform_user_management_role_management',
        },
        CREW_MANAGEMENT: {
            CREW_LOGIN: 'nav_platform_crew_management_crew_login',
        },
        VESSEL_MANAGEMENT: {
            VESSEL_OVERVIEW: 'nav_platform_vessel_management_vessel_overview',
            GROUP_OVERVIEW: 'nav_platform_vessel_management_group_overview',
        },
        MIKROTIK_MANAGEMENT: {
            STATUS: 'nav_platform_mikrotik_management_mikrotik_status',
            ADD_VESSEL: 'nav_platform_mikrotik_management_add_mikrotik_vessel',
            VESSELS: 'nav_platform_mikrotik_management_mikrotik_vessels',
            HOTSPOT: {
                PIN_GENERATOR: 'nav_platform_mikrotik_management_hotspot_pin_generator',
            },
            FIREWALL: 'nav_platform_mikrotik_management_firewall',
        },
        ACCESS_CONTROL: {
            GROUP_PERMISSIONS: 'nav_platform_access_control_group_permissions',
            MANAGE_ORGANIZATIONS: 'nav_platform_access_control_manage_organizations',
            PERMISSION_MANAGEMENT: 'nav_platform_access_control_permission_management',
        },
        ORGANIZATION_MANAGEMENT: {
            OVERVIEW: 'nav_platform_organization_management_organization_overview',
        },
    },
} as const

// Type helper to extract all permission values
type ExtractPermissions<T> = T extends string
    ? T
    : T extends object
    ? ExtractPermissions<T[keyof T]>
    : never

export type PagePermission = ExtractPermissions<typeof PAGE_PERMISSIONS>

/**
 * Get all page permission values as an array
 * Useful for validation or testing
 */
export function getAllPagePermissions(): string[] {
    const permissions: string[] = []

    function extract(obj: Record<string, unknown>): void {
        for (const key in obj) {
            if (typeof obj[key] === 'string') {
                permissions.push(obj[key] as string)
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
                extract(obj[key] as Record<string, unknown>)
            }
        }
    }

    extract(PAGE_PERMISSIONS as unknown as Record<string, unknown>)
    return permissions
}

/**
 * Check if a string is a valid page permission
 */
export function isValidPagePermission(permission: string): permission is PagePermission {
    return getAllPagePermissions().includes(permission)
}
