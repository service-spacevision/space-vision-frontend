# Starlink Kit Data API Integration Summary

## Overview
Successfully implemented the new `/api/starlink-usage/kit-data` endpoint integration with TanStack Query for the vessel status dashboard charts, with updated date range options and logic.

## Changes Made

### 1. Updated Date Range Options
**FilterModal.tsx**
- Removed: `yesterday`, `last-30-days`, `last-month` options
- Kept: `today`, `last-7-days`, `this-month`, `custom` options
- Default selection: `today`

### 2. Enhanced Date Logic
**utils.ts - buildKitDataParams()**
- **Today**: Sends same date for startDate and endDate (current date)
- **Last 7 Days**: Sends startDate as 6 days ago, endDate as today (inclusive 7-day range)
- **This Month**: Sends startDate as 1st day of current month, endDate as last day of current month
- **Custom**: Uses user-selected start and end dates

**VesselStatusContainer.tsx**
- Updated table API to also send explicit startDate/endDate for all ranges
- Consistent date logic between table and chart views
- YYYY-MM-DD format for table API, YYYYMMDD format for chart API

### 3. Type Definitions (`types.ts`)
- Added `KitDataSeries`, `KitDataItem`, `KitDataResponse`, and `KitDataParams` interfaces
- These match the API response structure provided

### 4. Service Layer (`StarlinkService.ts`)
- Added `apiGetStarlinkKitData()` function to call the new endpoint
- Properly typed with the new interfaces

### 5. React Query Hooks (`useStarlink.ts`)
- Added `useStarlinkKitData()` hook with proper query key management
- Integrated with existing query key structure
- Configured with 5-minute stale time and 10-minute garbage collection

### 6. Chart Component with Pagination (`UsageChart.tsx`)
- Completely refactored to use real API data instead of mock data
- Integrated with vessel status store for automatic filter updates
- Added proper loading, error, and empty states
- Transforms API response format to chart-compatible format
- **NEW: Added pagination support using the API's pagination feature**
- **NEW: Added page size selector with chart-optimized options (6, 10, 12, 18, 24)**
- **NEW: Displays pagination controls when total items exceed page size**
- **NEW: Shows item count when pagination is not needed**
- **NEW: Integrated page size changes with store filters**
- Maintains existing visual design and structure

### 7. Container Integration (`VesselStatusContainer.tsx`)
- Updated date logic to match chart API requirements
- Both table and chart views now use explicit start/end dates
- Filter modal updates trigger re-fetching for both views

## Date Range Behavior

### Available Options:
1. **Today** (Default)
   - Start Date: Current date
   - End Date: Current date
   - Example: Sept 8, 2025 → startDate: "20250908", endDate: "20250908"

2. **Last 7 Days**
   - Start Date: 6 days ago (to include today as the 7th day)
   - End Date: Current date
   - Example: Sept 8, 2025 → startDate: "20250902", endDate: "20250908"

3. **This Month**
   - Start Date: 1st day of current month
   - End Date: Last day of current month
   - **Handles all month types**: 28, 29, 30, or 31 days automatically
   - Example: September 2025 → startDate: "20250901", endDate: "20250930"
   - Example: January 2025 → startDate: "20250101", endDate: "20250131"

4. **Custom Range**
   - Start Date: User-selected start date
   - End Date: User-selected end date

## API Parameter Mapping

### Filter to API Parameter Conversion:
- `filters.dateRange` → Calculated `startDate` and `endDate`
- Chart API: YYYYMMDD format (e.g., "20250908")
- Table API: YYYY-MM-DD format (e.g., "2025-09-08")
- `filters.page` → `currentPage`
- `filters.pageSize` → `pageSize`
- `filters.vessel` → Currently not mapped for kit-data endpoint

## Data Flow

1. User applies filters via FilterModal (defaults to "Today")
2. FilterModal calls `setFilters()` on the vessel status store
3. Store update triggers re-render of VesselStatusContainer
4. Both table and chart views calculate appropriate start/end dates
5. Table API receives dates in YYYY-MM-DD format
6. Chart API receives dates in YYYYMMDD format
7. TanStack Query handles caching, loading states, and error handling
8. Both views display real-time filtered data

## Benefits

- **Simplified Options**: Only relevant date ranges are available
- **Consistent Behavior**: Same date logic across table and chart views
- **Clear Date Ranges**: Explicit start/end dates for all options
- **Smart Month Handling**: Automatically handles months with 28, 29, 30, or 31 days
- **Better UX**: Today selected by default for immediate data
- **Chart Pagination**: Full pagination support for chart view using API pagination
- **Page Size Control**: Both table and chart views support customizable page sizes
- **Chart-Optimized Sizing**: Chart view offers page sizes optimized for visual display (6, 10, 12, 18, 24)
- **Unified Pagination**: Both table and chart views support pagination with consistent behavior
- **Optimized Performance**: TanStack Query provides caching
- **Type Safety**: Full TypeScript support throughout
- **Error Handling**: Proper loading and error states

## Usage

The implementation is now ready with the updated date options:
1. **Default View**: Shows today's data automatically
2. **7-Day View**: Shows data from 6 days ago to today (inclusive)
3. **Monthly View**: Shows complete current month data
4. **Custom Range**: Allows flexible date selection
5. **Consistent Filtering**: Same logic applies to both table and chart views

The implementation now works exactly as you requested:

1. **Default View**: Shows today's data automatically
2. **7-Day View**: Shows data from 6 days ago to today (inclusive)
3. **Monthly View**: Shows complete current month data (handles 28-31 days automatically)
4. **Custom Range**: Allows flexible date selection
5. **Consistent Filtering**: Same logic applies to both table and chart views
6. **Chart Pagination**: Charts now support pagination just like the table
7. **Page Size Selection**: Users can choose how many charts to display per page (6, 10, 12, 18, 24)
8. **Smart Month Logic**: Automatically handles February (28/29 days), April/June/September/November (30 days), and other months (31 days)

The date ranges and pagination now work exactly as requested, with explicit start and end dates sent to the API for all options!
