# Permission-Based Routing Implementation

This document explains how the permission-based routing system works in the application and how to use it to protect pages.

## Overview

The application implements a comprehensive permission-based routing system that:
1. Redirects users to the first page they have access to after login
2. Prevents unauthorized access to pages based on navigation permissions
3. Automatically redirects users without permission to accessible pages
4. Handles both client-side and server-side route protection

## Key Components

### 1. Route Permission Utilities (`/src/utils/routePermissions.ts`)

Provides helper functions for working with navigation permissions and routes:

- **`getFirstAccessibleRoute(navigationItems, permissions)`**
  - Finds the first route a user has permission to access
  - Used during login to determine where to redirect users
  - Returns `string | null`

- **`hasRouteAccess(routeKey, permissions)`**
  - Checks if a user has access to a specific route
  - Returns `boolean`

- **`getAllAccessibleRoutes(navigationItems, permissions)`**
  - Returns an array of all routes a user can access
  - Returns `string[]`

- **`getNavigationKeyFromPath(navigationItems, path)`**
  - Gets the navigation key from a route path
  - Used to determine which permission to check for a given path
  - Returns `string | null`

### 2. Page Access Hook (`/src/hooks/usePageAccess.ts`)

Provides React hooks for checking page access:

#### `usePageAccess(pageKey?: string)`

Main hook for protecting pages. Automatically redirects users without permission.

```tsx
const { hasAccess, isChecking } = usePageAccess('nav_dashboard_analytic')
```

**Parameters:**
- `pageKey` (optional): The navigation key for the page. If not provided, inferred from pathname

**Returns:**
- `hasAccess`: boolean - Whether user has access
- `isChecking`: boolean - Whether permissions are still loading

**Behavior:**
- If user lacks permission, redirects to first accessible route
- If no accessible routes, redirects to `/access-denied`

#### `useHasNavigationAccess(navKey: string)`

Check-only hook that doesn't redirect. Useful for conditional rendering.

```tsx
const { hasAccess, isChecking } = useHasNavigationAccess('nav_dashboard_analytic')
```

### 3. Page Access Guard Component (`/src/components/shared/PageAccessGuard.tsx`)

A wrapper component to protect entire pages:

```tsx
<PageAccessGuard pageKey="nav_dashboard_analytic">
  <YourPageContent />
</PageAccessGuard>
```

**Props:**
- `pageKey` (optional): Navigation key for the page
- `loadingComponent` (optional): Custom loading component
- `children`: Page content to protect

## Usage Examples

### Example 1: Protecting a Page with PageAccessGuard

The simplest way to protect a page:

```tsx
// app/(protected-pages)/dashboards/analytic/page.tsx
import { PageAccessGuard } from '@/components/shared/PageAccessGuard'
import AnalyticDashboard from './_components/AnalyticDashboard'

export default function Page() {
    return (
        <PageAccessGuard pageKey="nav_dashboard_analytic">
            <AnalyticDashboard />
        </PageAccessGuard>
    )
}
```

### Example 2: Using the Hook Directly

For more control over the loading and access states:

```tsx
'use client'

import { usePageAccess } from '@/hooks/usePageAccess'
import { Spinner } from '@/components/ui'

export default function MyProtectedPage() {
    const { hasAccess, isChecking } = usePageAccess('nav_vessel_status')

    if (isChecking) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Spinner size={40} />
            </div>
        )
    }

    if (!hasAccess) {
        // This case rarely renders since the hook redirects
        return null
    }

    return (
        <div>
            {/* Your protected content */}
        </div>
    )
}
```

### Example 3: Conditional Rendering Based on Access

Use `useHasNavigationAccess` when you want to conditionally show content without redirecting:

```tsx
'use client'

import { useHasNavigationAccess } from '@/hooks/usePageAccess'
import { Button } from '@/components/ui'

export default function DashboardLayout() {
    const { hasAccess: canAccessAnalytics } = useHasNavigationAccess('nav_dashboard_analytic')
    const { hasAccess: canAccessVessels } = useHasNavigationAccess('nav_vessel_status')

    return (
        <div>
            <h1>Quick Links</h1>
            {canAccessAnalytics && (
                <Button onClick={() => router.push('/dashboards/analytic')}>
                    View Analytics
                </Button>
            )}
            {canAccessVessels && (
                <Button onClick={() => router.push('/dashboards/quick-access/vessel-status')}>
                    View Vessels
                </Button>
            )}
        </div>
    )
}
```

## How Login Redirection Works

### Before the Fix

Previously, all users were redirected to `/dashboards/analytic` after login, regardless of permissions:

```tsx
// ❌ Old behavior
const redirectUrl = callbackUrl || '/dashboards/analytic'
router.push(redirectUrl)
```

**Problem:** Users without permission to view analytics would see the page briefly, then get an error or access denied message.

### After the Fix

Now, users are redirected to the first page they have permission to access:

```tsx
// ✅ New behavior
if (!redirectUrl) {
    const navigationPermissions = data.user?.permissions?.navigation_permissions || []
    const firstAccessibleRoute = getFirstAccessibleRoute(navigationConfig, navigationPermissions)
    redirectUrl = firstAccessibleRoute || appConfig.authenticatedEntryPath
}
router.push(redirectUrl)
```

**Flow:**
1. User signs in successfully
2. System gets user's navigation permissions from response
3. Finds first accessible route using `getFirstAccessibleRoute()`
4. Redirects user to that route
5. If no accessible routes found, falls back to default entry path (which should also be protected)

## Navigation Permission Keys

Permission keys match the navigation item keys defined in navigation config files. Here are some examples:

| Permission Key | Route Path | Description |
|---------------|------------|-------------|
| `nav_dashboard_analytic` | `/dashboards/analytic` | Analytics Dashboard |
| `nav_vessel_status` | `/dashboards/quick-access/vessel-status` | Vessel Status |
| `nav_user_overview` | `/dashboards/quick-access/user-overview` | User Overview |
| `nav_platform_user_management_overview` | `/platform/user-management/overview` | User Management |
| `nav_platform_vessel_management_vessel_overview` | `/platform/vessel-management/vessel-overview` | Vessel Management |

## Best Practices

### 1. Always Protect Authenticated Pages

Every protected page should either:
- Use the `<PageAccessGuard>` component, OR
- Implement `usePageAccess()` hook with proper loading states

### 2. Keep Navigation Keys Consistent

Ensure navigation keys in:
- `routes-components.config.ts`
- Navigation config files (`dashboards.navigation.config.ts`, etc.)
- Database permission records

all match exactly.

### 3. Handle Loading States

Always show a loading indicator while permissions are being checked:

```tsx
if (isChecking) {
    return <LoadingSpinner />
}
```

### 4. Test Permission Scenarios

Test your protected pages with different permission sets:
- User with no permissions (should redirect to access denied)
- User with limited permissions (should see only permitted pages)
- Super admin (should see all pages)

### 5. Use Type-Safe Permission Keys

Define permission key constants to avoid typos:

```tsx
// constants/permissions.constant.ts
export const PAGE_PERMISSIONS = {
    DASHBOARD_ANALYTIC: 'nav_dashboard_analytic',
    VESSEL_STATUS: 'nav_vessel_status',
    USER_OVERVIEW: 'nav_user_overview',
} as const

// Usage
<PageAccessGuard pageKey={PAGE_PERMISSIONS.DASHBOARD_ANALYTIC}>
```

## Error Handling

### No Accessible Routes

If a user has no accessible routes:
- They're redirected to `/access-denied`
- Consider showing a contact support message
- Log this as it may indicate a configuration issue

### Invalid Navigation Keys

If `getNavigationKeyFromPath()` returns `null`:
- The page is allowed by default (might be public)
- Consider adding explicit checks for sensitive pages
- Ensure all protected pages are in navigation config

## Integration with Existing Systems

### Works With

- ✅ Navigation filtering (`useFilteredNavigation`)
- ✅ Component permissions (`useComponentPermission`)
- ✅ API permissions (`useApiPermission`)
- ✅ MFA flow
- ✅ Session management

### Middleware Coordination

The middleware (`middleware.ts`) handles:
- Authentication check (token presence)
- Public vs protected route filtering
- Auth route restrictions

Client-side page access handles:
- Fine-grained permission checking
- User-specific route access
- Automatic redirection to permitted pages

Both work together for complete security.

## Troubleshooting

### User Keeps Getting Redirected

**Symptom:** User logs in but keeps getting redirected away from pages

**Solutions:**
1. Check user's `navigation_permissions` array includes correct keys
2. Verify navigation keys match between config and database
3. Check if permissions are loading properly (`isPermissionsLoading`)

### Page Briefly Shows Before Redirect

**Symptom:** Unauthorized page content flashes before redirect

**Solutions:**
1. Ensure `<PageAccessGuard>` is at the top of the component tree
2. Add proper loading states
3. Consider using `router.replace()` instead of `router.push()`

### Infinite Redirect Loop

**Symptom:** User gets stuck in redirect loop

**Solutions:**
1. Ensure at least one route is accessible to the user
2. Check that `/access-denied` is not protected
3. Verify fallback routes are accessible

## Migration Guide

To add protection to an existing page:

### Step 1: Identify the Navigation Key

Find the page's navigation key in the navigation config:

```tsx
// configs/navigation.config/dashboards.navigation.config.ts
{
    key: 'nav_dashboard_analytic', // <- This is your key
    path: '/dashboards/analytic',
    // ...
}
```

### Step 2: Wrap the Page Component

```tsx
// Before
export default function Page() {
    return <MyPageContent />
}

// After
import { PageAccessGuard } from '@/components/shared/PageAccessGuard'

export default function Page() {
    return (
        <PageAccessGuard pageKey="nav_dashboard_analytic">
            <MyPageContent />
        </PageAccessGuard>
    )
}
```

### Step 3: Test

1. Test with user who has permission
2. Test with user who doesn't have permission
3. Verify redirect behavior

## Related Documentation

- [Permission System](./PERMISSION_SYSTEM.md)
- [Navigation Configuration](./NAVIGATION_CONFIG.md)
- [Store Management](./STORE_MANAGEMENT.md)
- [Authentication Flow](./AUTH_FLOW.md)
