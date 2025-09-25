# Permission System Implementation

This document explains how the permission-based system works in our application, including navigation filtering and component permission checking.

## Overview

The permission system is designed to control access to:
1. **Navigation items** - Show/hide menu items based on user permissions
2. **Components** - Show/hide specific UI components based on user permissions
3. **API endpoints** - Control access to API calls based on user permissions

## API Response Structure

The system expects the following API response from `/api/users/profile`:

```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "id": 2,
    "email": "test@gmail.com",
    "fullName": "test",
    "username": "test",
    "roleId": 1,
    "isActive": true,
    "isEmailVerified": false,
    "mfaEnabled": false,
    "lastLoginAt": "2025-09-23T19:57:32.398Z",
    "profilePicture": null,
    "bio": null,
    "preferences": null,
    "createdAt": "2025-09-03T18:43:54.899Z",
    "updatedAt": "2025-09-03T18:43:54.899Z",
    "role": {
      "id": 1,
      "name": "admin",
      "displayName": "Admin",
      "description": "gendu",
      "isActive": true,
      "isSystem": true,
      "createdAt": "2025-09-03T18:42:38.791Z",
      "updatedAt": "2025-09-23T15:34:04.026Z",
      "createdBy": null,
      "organizationName": null,
      "permittedVesselGroups": [1, 2, 3, 5, 6, 7, 8],
      "organizationId": null
    },
    "permissions": {
      "id": 1,
      "roleId": 1,
      "api_permissions": null,
      "component_permissions": [
        "com_vessel_status_table_view",
        "com_vessel_status_chart_view"
      ],
      "navigation_permissions": [
        "nav_vessel_status",
        "nav_user_overview",
        "nav_dashboard_analytic",
        "nav_platform_user_management_overview",
        "nav_platform_user_management_role_management",
        "nav_platform_vessel_management_vessel_overview",
        "nav_platform_access_control_permission_management"
      ],
      "updatedAt": "2025-09-23T15:34:04.042Z"
    }
  }
}
```

## Permission Types

### 1. Navigation Permissions
Control which navigation menu items are visible to the user.

**Naming Convention:** `nav_[section]_[subsection]_[item]`

Examples:
- `nav_vessel_status` - Shows vessel status navigation item
- `nav_user_overview` - Shows user overview navigation item
- `nav_dashboard_analytic` - Shows dashboard analytics navigation item
- `nav_platform_user_management_overview` - Shows user management overview
- `nav_platform_access_control_permission_management` - Shows permission management

### 2. Component Permissions
Control which UI components are visible within a page.

**Naming Convention:** `com_[feature]_[component]_[action]`

Examples:
- `com_vessel_status_table_view` - Shows vessel status table component
- `com_vessel_status_chart_view` - Shows vessel status chart component

### 3. API Permissions
Control access to specific API endpoints (future implementation).

**Naming Convention:** `api_[resource]_[action]`

Examples:
- `api_users_create` - Access to create users API
- `api_vessels_delete` - Access to delete vessels API

## How to Use

### 1. Using Permission Hooks

#### Basic Permission Check
```tsx
import { usePermissions } from '@/hooks/usePermissions'

function MyComponent() {
    const { 
        hasComponentPermission,
        hasNavigationPermission,
        isPermissionsLoading 
    } = usePermissions()

    if (isPermissionsLoading) {
        return <div>Loading permissions...</div>
    }

    return (
        <div>
            {hasComponentPermission('com_vessel_status_table_view') && (
                <VesselStatusTable />
            )}
            
            {hasNavigationPermission('nav_vessel_status') && (
                <NavigationItem />
            )}
        </div>
    )
}
```

#### Specific Permission Hooks
```tsx
import { useComponentPermission, useNavigationPermission } from '@/hooks/usePermissions'

function MyComponent() {
    const { hasPermission: canViewTable, isLoading: tableLoading } = 
        useComponentPermission('com_vessel_status_table_view')
    
    const { hasPermission: canViewNav, isLoading: navLoading } = 
        useNavigationPermission('nav_vessel_status')

    if (tableLoading || navLoading) {
        return <div>Loading permissions...</div>
    }

    return (
        <div>
            {canViewTable && <VesselStatusTable />}
            {canViewNav && <NavigationItem />}
        </div>
    )
}
```

### 2. Using Permission Guards

#### Component Permission Guard
```tsx
import PermissionGuard from '@/components/shared/PermissionGuard'

function MyPage() {
    return (
        <div>
            <h1>Vessel Status</h1>
            
            <PermissionGuard 
                permission="com_vessel_status_table_view"
                fallback={<div>You don't have permission to view the table.</div>}
            >
                <VesselStatusTable />
            </PermissionGuard>

            <PermissionGuard 
                permission="com_vessel_status_chart_view"
                fallback={<div>You don't have permission to view the chart.</div>}
            >
                <VesselStatusChart />
            </PermissionGuard>
        </div>
    )
}
```

#### Navigation Permission Guard
```tsx
import NavigationGuard from '@/components/shared/NavigationGuard'

function NavigationMenu() {
    return (
        <ul>
            <NavigationGuard permission="nav_vessel_status">
                <li><Link href="/vessel-status">Vessel Status</Link></li>
            </NavigationGuard>
            
            <NavigationGuard permission="nav_user_overview">
                <li><Link href="/user-overview">User Overview</Link></li>
            </NavigationGuard>
        </ul>
    )
}
```

### 3. Automatic Navigation Filtering

The navigation system automatically filters menu items based on user permissions. No additional code is needed - just ensure your navigation keys match the permission names.

```tsx
// Navigation config
const navigationConfig = [
    {
        key: 'nav_vessel_status', // This key should match the permission name
        path: '/vessel-status',
        title: 'Vessel Status',
        // ...other properties
    }
]
```

### 4. Advanced Usage

#### Multiple Permissions
```tsx
import { usePermissions } from '@/hooks/usePermissions'

function MyComponent() {
    const { hasComponentPermission } = usePermissions()
    
    const canViewTable = hasComponentPermission('com_vessel_status_table_view')
    const canViewChart = hasComponentPermission('com_vessel_status_chart_view')
    
    // Show different UI based on available permissions
    if (canViewTable && canViewChart) {
        // Show view toggle
        return <ViewToggleComponent />
    } else if (canViewTable) {
        // Show only table
        return <TableOnlyComponent />
    } else if (canViewChart) {
        // Show only chart
        return <ChartOnlyComponent />
    } else {
        // No permissions
        return <AccessDeniedComponent />
    }
}
```

#### Permission Loading States
```tsx
import { usePermissions } from '@/hooks/usePermissions'

function MyComponent() {
    const { hasComponentPermission, isPermissionsLoading } = usePermissions()
    
    // Show loading while permissions are being fetched
    if (isPermissionsLoading) {
        return (
            <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
            </div>
        )
    }
    
    return (
        <div>
            {hasComponentPermission('com_vessel_status_table_view') && (
                <VesselStatusTable />
            )}
        </div>
    )
}
```

## Permission Flow

1. **User Login** → `apiSignIn()` returns user data with permissions
2. **Profile Fetch** → `usePermissions()` hook automatically calls `apiGetProfile()` if permissions are not loaded
3. **Permission Check** → Components use permission hooks to check access
4. **UI Rendering** → Components render based on permission results
5. **Navigation Filtering** → Navigation items are automatically filtered based on navigation permissions

## Files Modified/Created

### Core Permission System
- `src/hooks/usePermissions.ts` - Main permission hooks
- `src/services/AuthService.ts` - Updated to support profile API
- `src/store/authStore.ts` - Updated to store permissions
- `src/@types/auth.ts` - Updated type definitions

### Permission Guards
- `src/components/shared/PermissionGuard.tsx` - Component permission wrapper
- `src/components/shared/NavigationGuard.tsx` - Navigation permission wrapper

### Navigation Integration
- `src/components/template/Navigation/NavigationProvider.tsx` - Updated to use new permission system
- `src/utils/navigationPermissions.ts` - Updated navigation filtering utilities
- `src/hooks/useFilteredNavigation.ts` - Updated to use new hooks

### Example Implementation
- `src/app/(protected-pages)/dashboards/quick-access/vessel-status/_components/VesselStatusContainer.tsx` - Example usage

## Best Practices

1. **Consistent Naming**: Follow the naming conventions for permissions
2. **Loading States**: Always handle permission loading states
3. **Fallback Content**: Provide meaningful fallback content when permissions are denied
4. **Error Handling**: Handle permission fetch errors gracefully
5. **Performance**: Use specific permission hooks when checking single permissions
6. **Security**: Remember that client-side permission checks are for UX only - always validate on the server

## Troubleshooting

1. **Permissions not loading**: Check if user is authenticated and API is returning correct structure
2. **Navigation not filtering**: Verify navigation keys match permission names exactly
3. **Components still showing**: Ensure permission hooks are used correctly and permissions are loaded
4. **Loading states**: Make sure to handle `isPermissionsLoading` state properly