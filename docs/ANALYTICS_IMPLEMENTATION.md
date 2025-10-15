# Analytics Dashboard Implementation

## Overview
This document describes the implementation of the analytics dashboard that integrates with the `/api/starlink-usage/analytics` endpoint using client-side data fetching with React Query.

## Architecture Pattern

The analytics module follows the same pattern as other modules in the application (e.g., PIN Generator):

```
Module Structure:
├── _api/
│   └── useAnalytic.tsx          # React Query hooks
├── _components/
│   └── [Component files]        # UI components
├── _service/
│   └── analyticService.ts       # API service functions
├── page.tsx                     # Page component
└── types.ts                     # TypeScript types
```

## API Integration

### Endpoint
- **URL**: `/api/starlink-usage/analytics`
- **Method**: GET
- **Authentication**: Required (Bearer token from auth-token cookie)

### Response Structure
```json
{
  "success": true,
  "message": "Analytics data retrieved successfully",
  "data": {
    "thisWeek": { ... },
    "thisMonth": { ... },
    "thisYear": { ... }
  }
}
```

Each period contains:
- **metrics**: User, group, and vessel counts (total and active)
- **vesselAnalytic**: Priority and standard data usage with time series
- **topOrganizations**: Total usage and list of top organizations
- **topVessels**: Top 10 vessels by data usage

## Files Structure

### 1. Types (`types.ts`)
Defines TypeScript interfaces for the API response:
- `MetricsData`: Users, groups, and vessels with total/active counts
- `VesselAnalyticData`: Priority/standard usage with time series data
- `TopOrganizationData`: Organizations with total usage
- `TopVesselData`: Individual vessel usage data
- `AnalyticsApiResponse`: Complete API response type
- `AnalyticDashboardData`: Processed data for the dashboard

### 2. API Service (`_service/analyticService.ts`)
Client-side API service using Axios:
```typescript
export async function apiGetAnalytics(): Promise<AnalyticsApiResponse>
```

**Features:**
- Uses `ApiService.fetchDataWithAxios` (shared Axios instance)
- Automatically includes auth token from Zustand store
- Handles request/response interceptors
- Marked with `"use client"` for client-side execution

### 3. React Query Hook (`_api/useAnalytic.tsx`)
Custom hook for data fetching and caching:
```typescript
export const useAnalytics = (enabled = true) => {
  return useQuery({
    queryKey: analyticKeys.data(),
    queryFn: () => apiGetAnalytics(),
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
    refetchOnWindowFocus: true,
  })
}
```

**Features:**
- Automatic caching and background refetching
- Stale-while-revalidate pattern
- Window focus refetching
- Query key management with `analyticKeys`

### 4. Page Component (`page.tsx`)
Simple wrapper that renders the dashboard:
```typescript
export default function Page() {
    return <AnalyticDashboard />
}
```

### 5. Dashboard Component (`_components/AnalyticDashboard.tsx`)
Main component that:
- Fetches data using `useAnalytics()` hook
- Handles loading and error states
- Manages period selection state
- Renders child components with data

### 6. Child Components

#### AnalyticChart.tsx → VesselAnalytic
- Renamed to reflect vessel-specific data
- Displays priority vs standard data usage
- Shows total usage for each type
- Chart displays two series: Priority and Standard

#### Metrics.tsx
- Displays:
  - **Active Users** (with total count)
  - **Active Groups** (with total count)
  - **Active Vessels** (with total count)
- Changed icons to match data types (Users, Groups, Ships)

#### TopChannel.tsx → TopOrganizations
- Renamed to TopOrganizations
- Displays top organizations by data usage
- Calculates percentage based on total usage
- Shows data in GB with 2 decimal places
- Export functionality for CSV

#### TopPerformingPages.tsx → TopVessels
- Renamed to TopVessels
- Displays top 10 vessels by usage
- Shows priority and standard usage separately
- Calculates and displays total usage
- Export functionality for CSV

## Data Flow

```
User → Page Component
         ↓
    AnalyticDashboard (client component)
         ↓
    useAnalytics() hook
         ↓
    apiGetAnalytics() service
         ↓
    ApiService.fetchDataWithAxios()
         ↓
    Axios with interceptors
         ↓
    API Endpoint (/api/starlink-usage/analytics)
```

### Authentication Flow
1. User logs in → Auth token stored in Zustand store
2. Auth token also saved to cookie (`auth-token`)
3. Axios request interceptor reads token from Zustand store
4. Token added to `Authorization: Bearer {token}` header
5. Request sent to API with credentials

### 4. Components

#### AnalyticChart.tsx → VesselAnalytic
- Renamed to reflect vessel-specific data
- Displays priority vs standard data usage
- Shows total usage for each type
- Removed GrowShrink indicators (not in API)
- Chart displays two series: Priority and Standard

#### Metrics.tsx
- Updated to display:
  - **Active Users** (with total count)
  - **Active Groups** (with total count)
  - **Active Vessels** (with total count)
- Removed percentage growth indicators
- Changed icons to match data types (Users, Groups, Ships)

#### TopChannel.tsx → TopOrganizations
- Renamed to TopOrganizations
- Displays top organizations by data usage
- Calculates percentage based on total usage
- Shows data in GB with 2 decimal places
- Export functionality for CSV

#### TopPerformingPages.tsx → TopVessels
- Renamed to TopVessels
- Displays top 10 vessels by usage
- Shows priority and standard usage separately
- Calculates and displays total usage
- Export functionality for CSV

#### AnalyticDashboard.tsx
- Updated component imports and names
- Removed unused components (DeviceSession, Traffic)
- Updated layout to use new components
- Maintained period selection functionality

#### AnalyticHeader.tsx
- Fixed typo: "Annualy" → "Annually"

## Data Mapping

### Period Mapping
- UI State: `thisWeek` / `thisMonth` / `thisYear`
- Display Labels: "Weekly" / "Monthly" / "Annually"

### Metrics Display
- Shows active counts prominently
- Total counts displayed as secondary info
- No growth percentages (not available in API)

### Chart Data
- Priority data (primary color - COLORS[0])
- Standard data (secondary color - COLORS[7])
- X-axis: Date labels from API
- Y-axis: Usage in GB

### Organizations
- Sorted by total usage (handled by API)
- Percentage calculated client-side: `(org.total / totalUsages) * 100`
- Total usage displayed in header

### Vessels
- Top 10 vessels displayed (provided by API)
- Priority + Standard + Total columns
- All values in GB with 2 decimals

## Usage

The analytics dashboard automatically fetches data when the component mounts. Users can:
1. View loading state while data is being fetched
2. Switch between Weekly, Monthly, and Annually views (filters client-side data)
3. View vessel data usage trends over time
4. See active vs total counts for users, groups, and vessels
5. Identify top organizations by data consumption
6. Track top vessels by usage
7. Export organization and vessel data to CSV

## State Management

### React Query Cache
- Query Key: `['analytics', 'data']`
- Stale Time: 5 minutes (data considered fresh)
- GC Time: 10 minutes (cache cleared after this period)
- Refetch on Window Focus: Enabled

### Local State
- Period selection: `useState<Period>('thisMonth')`
- Managed in `AnalyticDashboard` component

## Error Handling

### Loading State
Shows a centered loading spinner while data is being fetched.

### Error State
Displays error message if:
- API request fails
- Network error occurs
- Authentication fails (401)
- Server error (500, etc.)

### No Data State
Shows message if API returns success but no data is available.

### Authentication Errors (401)
If you encounter 401 errors:
1. Ensure the user is logged in
2. Check that the `auth-token` cookie is set (check browser DevTools > Application > Cookies)
3. Verify the token hasn't expired (default: 24 hours)
4. Check Zustand store has valid token

The Axios interceptor automatically:
- Retrieves the auth token from Zustand store
- Adds it to the Authorization header as `Bearer {token}`
- Includes credentials in the request

## Benefits of Client-Side Approach

1. **Consistency**: Follows the same pattern as other modules (PIN Generator, etc.)
2. **Caching**: React Query provides automatic caching and background refetching
3. **Loading States**: Built-in loading, error, and success states
4. **Refetching**: Automatic refetch on window focus and network reconnect
5. **No Server Overhead**: Analytics data doesn't need to be server-rendered
6. **Better UX**: Instant period switching without server roundtrips
7. **Simpler Architecture**: No need for separate server/client API services
