# Permission-Based Routing - Quick Reference

## Problem Solved

**Issue:** After login, all users were redirected to `/dashboards/analytic` regardless of whether they had permission to access that page.

**Solution:** Implemented a permission-based routing system that:
1. Redirects users to the first page they have access to after login
2. Protects pages from unauthorized access
3. Automatically redirects unauthorized users to permitted pages

## Quick Implementation

### Protect a Page (3 Steps)

```tsx
// 1. Import the guard and constant
import { PageAccessGuard } from '@/components/shared/PageAccessGuard'
import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'

// 2. Find your page's permission key from PAGE_PERMISSIONS

// 3. Wrap your page content
export default function Page() {
    return (
        <PageAccessGuard pageKey={PAGE_PERMISSIONS.DASHBOARD.ANALYTIC}>
            <YourPageContent />
        </PageAccessGuard>
    )
}
```

## Key Files Created

| File | Purpose |
|------|---------|
| `utils/routePermissions.ts` | Helper functions for route permission logic |
| `hooks/usePageAccess.ts` | React hooks for checking page access |
| `components/shared/PageAccessGuard.tsx` | Wrapper component to protect pages |
| `constants/page-permissions.constant.ts` | Type-safe permission key constants |
| `docs/PERMISSION_BASED_ROUTING.md` | Complete documentation |

## Key Files Modified

| File | Changes |
|------|---------|
| `hooks/api/useAuth.ts` | Updated login redirect logic to use first accessible route |
| `app/(protected-pages)/dashboards/analytic/page.tsx` | Added PageAccessGuard protection |

## How It Works

### Login Flow

1. User signs in successfully
2. System receives user data with `navigation_permissions` array
3. `getFirstAccessibleRoute()` finds first permitted page
4. User is redirected to that page (not hardcoded `/dashboards/analytic`)

### Page Protection Flow

1. User navigates to a protected page
2. `PageAccessGuard` checks permissions via `usePageAccess` hook
3. If no permission:
   - Finds first accessible route
   - Redirects user to that route
   - Shows loading state during check
4. If has permission:
   - Renders page content

## Permission Keys Reference

Common permission keys from `PAGE_PERMISSIONS`:

```typescript
// Dashboard
PAGE_PERMISSIONS.DASHBOARD.ANALYTIC
PAGE_PERMISSIONS.DASHBOARD.QUICK_ACCESS.VESSEL_STATUS
PAGE_PERMISSIONS.DASHBOARD.QUICK_ACCESS.USER_OVERVIEW

// Platform - User Management
PAGE_PERMISSIONS.PLATFORM.USER_MANAGEMENT.OVERVIEW
PAGE_PERMISSIONS.PLATFORM.USER_MANAGEMENT.ROLE_MANAGEMENT

// Platform - Vessel Management
PAGE_PERMISSIONS.PLATFORM.VESSEL_MANAGEMENT.VESSEL_OVERVIEW
PAGE_PERMISSIONS.PLATFORM.VESSEL_MANAGEMENT.GROUP_OVERVIEW

// Platform - Access Control
PAGE_PERMISSIONS.PLATFORM.ACCESS_CONTROL.PERMISSION_MANAGEMENT
PAGE_PERMISSIONS.PLATFORM.ACCESS_CONTROL.MANAGE_ORGANIZATIONS
```

## Usage Examples

### Example 1: Simple Page Protection

```tsx
import { PageAccessGuard } from '@/components/shared/PageAccessGuard'
import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'

export default function VesselStatusPage() {
    return (
        <PageAccessGuard pageKey={PAGE_PERMISSIONS.DASHBOARD.QUICK_ACCESS.VESSEL_STATUS}>
            <VesselStatusDashboard />
        </PageAccessGuard>
    )
}
```

### Example 2: Conditional Rendering

```tsx
'use client'

import { useHasNavigationAccess } from '@/hooks/usePageAccess'
import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'

export default function QuickLinksWidget() {
    const { hasAccess } = useHasNavigationAccess(
        PAGE_PERMISSIONS.DASHBOARD.ANALYTIC
    )

    return (
        <div>
            {hasAccess && (
                <Link href="/dashboards/analytic">
                    View Analytics
                </Link>
            )}
        </div>
    )
}
```

### Example 3: Custom Loading State

```tsx
import { PageAccessGuard } from '@/components/shared/PageAccessGuard'
import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'
import { CustomSpinner } from '@/components/ui'

export default function Page() {
    return (
        <PageAccessGuard 
            pageKey={PAGE_PERMISSIONS.PLATFORM.USER_MANAGEMENT.OVERVIEW}
            loadingComponent={<CustomSpinner />}
        >
            <UserManagement />
        </PageAccessGuard>
    )
}
```

## Testing Checklist

When implementing permission-based routing:

- [ ] User with permission can access the page
- [ ] User without permission is redirected
- [ ] Loading state shows while checking permissions
- [ ] No flash of unauthorized content
- [ ] After login, user goes to first accessible page
- [ ] User with no permissions sees access denied page
- [ ] Permission keys match navigation config
- [ ] MFA flow still works correctly

## Common Issues & Solutions

### Issue: User stuck in redirect loop
**Solution:** Ensure user has at least one accessible route, or `/access-denied` is public

### Issue: Page flashes before redirect
**Solution:** Ensure `PageAccessGuard` is at top level of page component

### Issue: Permissions not loading
**Solution:** Check `usePermissions` hook and `apiGetProfile` response

## API Response Format

The auth API should return user data with this structure:

```typescript
{
    user: {
        id: number
        name: string
        email: string
        permissions: {
            navigation_permissions: string[]  // e.g., ['nav_dashboard_analytic', 'nav_vessel_status']
            component_permissions: string[]
            api_permissions: string[]
        }
    },
    token: string
}
```

## Next Steps

1. **Add PageAccessGuard to all protected pages**
2. **Update permission keys in database** to match `PAGE_PERMISSIONS` constants
3. **Test with different user roles** and permission sets
4. **Consider adding analytics** to track unauthorized access attempts
5. **Document permission requirements** for each page in your API/database

## Related Documentation

- Full Guide: `docs/PERMISSION_BASED_ROUTING.md`
- Permission System: `docs/PERMISSION_SYSTEM.md`
- Navigation Config: `configs/navigation.config/`
- Routes Config: `configs/routes-components.config.ts`
