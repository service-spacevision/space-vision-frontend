# Permission-Based Routing Flow Diagram

## Login Flow

```
┌─────────────────┐
│  User Signs In  │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  API Returns User Data  │
│  with permissions:      │
│  {                      │
│    navigation_perms: [] │
│    component_perms: []  │
│    api_perms: []        │
│  }                      │
└────────┬────────────────┘
         │
         ▼
┌──────────────────────────┐
│  Has MFA Enabled?        │
└────┬─────────────────┬───┘
     │ Yes             │ No
     ▼                 ▼
┌─────────────┐  ┌─────────────────────────────┐
│ Redirect to │  │ Check for callback URL      │
│ MFA Verify  │  └────────┬────────────────────┘
└─────────────┘           │
                          ▼
                  ┌──────────────────────────┐
                  │  Has Callback URL?       │
                  └────┬─────────────────┬───┘
                       │ No              │ Yes
                       ▼                 ▼
              ┌────────────────────┐  ┌──────────────┐
              │ getFirstAccessible │  │ Use Callback │
              │ Route()            │  │ URL          │
              └────────┬───────────┘  └──────┬───────┘
                       │                     │
                       ▼                     │
              ┌────────────────────┐        │
              │ Found Route?       │        │
              └────┬───────────┬───┘        │
                   │ Yes       │ No         │
                   ▼           ▼            │
         ┌──────────────┐ ┌─────────┐     │
         │ First Access │ │ Fallback│     │
         │ ible Route   │ │ Default │     │
         └──────┬───────┘ └────┬────┘     │
                │              │           │
                └──────────────┴───────────┘
                               │
                               ▼
                    ┌──────────────────┐
                    │ Redirect to URL  │
                    └──────────────────┘
```

## Page Access Check Flow

```
┌─────────────────────────┐
│  User Navigates to Page │
└───────────┬─────────────┘
            │
            ▼
┌───────────────────────────┐
│  PageAccessGuard Mounts   │
│  or usePageAccess() Calls │
└───────────┬───────────────┘
            │
            ▼
┌───────────────────────────┐
│  Get Current Pathname     │
└───────────┬───────────────┘
            │
            ▼
┌──────────────────────────────┐
│  getNavigationKeyFromPath()  │
│  Finds permission key        │
│  e.g., 'nav_dashboard_       │
│  analytic'                   │
└───────────┬──────────────────┘
            │
            ▼
┌─────────────────────────────┐
│  Check User's Navigation    │
│  Permissions Array          │
└───────┬─────────────────────┘
        │
        ▼
┌───────────────────────┐
│  Permission Found?    │
└───┬───────────────┬───┘
    │ Yes           │ No
    ▼               ▼
┌──────────┐  ┌─────────────────────────┐
│ Render   │  │ getFirstAccessibleRoute()│
│ Page     │  └─────────┬───────────────┘
│ Content  │            │
└──────────┘            ▼
              ┌──────────────────────┐
              │  Found Route?        │
              └────┬────────────┬────┘
                   │ Yes        │ No
                   ▼            ▼
         ┌──────────────┐  ┌─────────────┐
         │ Redirect to  │  │ Redirect to │
         │ First Route  │  │ /access-    │
         │              │  │ denied      │
         └──────────────┘  └─────────────┘
```

## Component Hierarchy

```
┌───────────────────────────────────────┐
│  Page Component                       │
│  (e.g., /dashboards/analytic/page.tsx)│
└───────────────┬───────────────────────┘
                │
                ▼
┌───────────────────────────────────────┐
│  <PageAccessGuard>                    │
│    pageKey="nav_dashboard_analytic"   │
└───────────────┬───────────────────────┘
                │
                ├──► usePageAccess()
                │      │
                │      ├──► usePermissions()
                │      │      │
                │      │      └──► useAuthStore()
                │      │
                │      ├──► getNavigationKeyFromPath()
                │      │
                │      └──► getFirstAccessibleRoute()
                │
                ▼
┌───────────────────────────────────────┐
│  Conditional Render:                  │
│                                       │
│  if (isChecking)                      │
│    → Show <Spinner />                 │
│                                       │
│  if (hasAccess)                       │
│    → Render {children}                │
│                                       │
│  else                                 │
│    → null (redirect happens in hook)  │
└───────────────────────────────────────┘
```

## Permission Check Decision Tree

```
                  ┌─────────────────┐
                  │ Is Authenticated?│
                  └────┬────────┬────┘
                       │ No     │ Yes
                       ▼        ▼
                  ┌─────────┐  ┌──────────────────────┐
                  │Redirect │  │Are Permissions Loaded?│
                  │to Login │  └────┬────────────┬─────┘
                  └─────────┘       │ No         │ Yes
                                    ▼            ▼
                              ┌──────────┐  ┌─────────────────┐
                              │Show Load │  │Check Permission │
                              │ing State │  │Array            │
                              └──────────┘  └────┬────────┬───┘
                                                 │ Has    │ No
                                                 ▼        ▼
                                          ┌──────────┐ ┌────────────┐
                                          │Allow     │ │Find First  │
                                          │Access    │ │Accessible  │
                                          └──────────┘ │& Redirect  │
                                                       └────────────┘
```

## Data Flow

```
┌──────────────┐
│   Backend    │
│   API        │
└──────┬───────┘
       │ Returns user data with permissions
       ▼
┌──────────────────────┐
│  apiSignIn()         │
│  or apiGetProfile()  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────────────┐
│  useAuthStore                │
│  - Stores user data          │
│  - Stores permissions:       │
│    * navigation_permissions  │
│    * component_permissions   │
│    * api_permissions         │
└──────┬───────────────────────┘
       │
       ▼
┌──────────────────────────┐
│  usePermissions Hook     │
│  - Fetches if missing    │
│  - Returns permissions   │
│  - Returns loading state │
└──────┬───────────────────┘
       │
       ├──► usePageAccess
       │    - Checks route permission
       │    - Redirects if no access
       │
       ├──► useFilteredNavigation
       │    - Filters menu items
       │    - Shows only permitted items
       │
       └──► useComponentPermission
            - Checks component permission
            - Controls UI elements
```

## File Dependencies

```
┌─────────────────────────────────┐
│  app/**/page.tsx                │
└─────────────┬───────────────────┘
              │ imports
              ▼
┌─────────────────────────────────┐
│  PageAccessGuard.tsx            │
└─────────────┬───────────────────┘
              │ uses
              ▼
┌─────────────────────────────────┐
│  usePageAccess.ts               │
└─────────────┬───────────────────┘
              │ uses
              ├──────────────────────┐
              │                      │
              ▼                      ▼
┌─────────────────────┐  ┌─────────────────────┐
│  usePermissions.ts  │  │ routePermissions.ts │
└─────────┬───────────┘  └─────────┬───────────┘
          │                        │
          │ uses                   │ uses
          ▼                        ▼
┌─────────────────┐      ┌─────────────────────┐
│  authStore.ts   │      │ navigation.config   │
└─────────────────┘      └─────────────────────┘
```

## Key Functions Flow

### getFirstAccessibleRoute()

```
Input: (navigationItems[], permissions[])
  │
  ├─► Loop through navigationItems
  │     │
  │     ├─► Is type === 'item' && has path?
  │     │     │
  │     │     ├─► Yes: Check if permission exists
  │     │     │         │
  │     │     │         ├─► Yes: RETURN path ✓
  │     │     │         └─► No: Continue
  │     │     │
  │     │     └─► No: Check subMenu
  │     │               │
  │     │               └─► Recursively call getFirstAccessibleRoute()
  │     │                     │
  │     │                     └─► If found: RETURN path ✓
  │     └─► Continue to next item
  │
  └─► No route found: RETURN null
```

### usePageAccess Hook Lifecycle

```
1. Component Mounts
   │
   ├─► useEffect runs
   │     │
   │     ├─► Check: isPermissionsLoading?
   │     │     │
   │     │     ├─► Yes: setIsChecking(true), return
   │     │     │
   │     │     └─► No: Continue
   │     │
   │     ├─► Get navigation key from pathname
   │     │
   │     ├─► Check if permission exists
   │     │     │
   │     │     ├─► Yes: setHasAccess(true)
   │     │     │
   │     │     └─► No: 
   │     │           ├─► Find first accessible route
   │     │           ├─► Redirect to that route
   │     │           └─► setHasAccess(false)
   │     │
   │     └─► setIsChecking(false)
   │
   └─► Return { hasAccess, isChecking }
```

## State Management Timeline

```
Time →
│
├─► User Clicks "Sign In"
│   - isLoading: true
│
├─► API Call to apiSignIn()
│   - Network request in progress
│
├─► API Response Received
│   - user: { ...userData, permissions: {...} }
│   - token: "..."
│
├─► setAuth() Called
│   - authStore.user = userData
│   - authStore.token = tokenData
│   - authStore.isAuthenticated = true
│   - Cookie set
│
├─► Navigation Decision
│   - getFirstAccessibleRoute() called
│   - First route found: "/dashboards/analytic"
│
├─► router.push("/dashboards/analytic")
│   - Navigation starts
│   - isLoading: false
│
├─► Page Component Mounts
│   - PageAccessGuard renders
│   - usePageAccess hook runs
│
├─► Permission Check
│   - isChecking: true
│   - Loading spinner shows
│
├─► Permissions Validated
│   - hasAccess: true
│   - isChecking: false
│
└─► Page Content Renders
    - User sees dashboard
```
