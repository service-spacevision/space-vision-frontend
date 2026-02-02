# MikroTik Status Management

This module provides comprehensive MikroTik usage status monitoring and management capabilities.

## API Integration

### MikroTik Usage Endpoint
```
GET /api/mikrotik-usage/vessel
```

#### Query Parameters
- `vesselId` (number, optional): ID of the vessel to filter by
- `mode` ('current-session' | 'all-time', optional): Time range mode
- `currentPage` (number, optional): Page number for pagination (default: 1)
- `pageSize` (number, optional): Number of records per page (default: 10)
- `username` (string, optional): Filter results by username (server-side search)

### MikroTik Vessels Endpoint
```
GET /api/mikrotik-vessels/
```

#### Query Parameters
- `all` (boolean, optional): Set to true to get all vessels without pagination
- `page` (number, optional): Page number for pagination (default: 1)
- `pageSize` (number, optional): Number of records per page (default: 10)

### Response Structures

#### MikroTik Usage Response
```typescript
{
  "success": true,
  "data": [
    {
      "id": 361,
      "vesselName": "Amil",
      "vesselId": 77,
      "username": "yhxh",
      "ip": "10.1.1.171",
      "mac": "4E:29:B7:5F:6F:95",
      "uptime": "7h9m16s",
      "rxMb": 77,
      "txMb": 382,
      "totalAllowedMb": 10240,
      "percentageUsed": "0.0",
      "lastUpdated": "2025-09-25T12:21:53.132Z"
    }
  ],
  "pagination": {
    "total": 10,
    "currentPage": 1,
    "pageSize": 2,
    "totalPages": 5
  }
}
```

#### MikroTik Vessels Response
```typescript
{
  "success": true,
  "message": "Mikrotik vessels retrieved successfully",
  "data": [
    {
      "id": 77,
      "vesselName": "Amil",
      "routerIp": "188.40.21.170",
      "apiPort": 23086,
      "createdAt": "2025-09-10T12:33:32.495Z",
      "updatedAt": "2025-09-10T12:33:32.495Z"
    }
  ],
  "pagination": {
    "total": 26,
    "page": 1,
    "pageSize": 2
  }
}
```

## Usage

### Using React Query Hooks

#### Get MikroTik Usage Data
```typescript
import { useMikrotikStatus } from './_api'

function MikroTikUsageComponent() {
    const { data, isLoading, error } = useMikrotikStatus({
        vesselId: 77,
        mode: 'current-session',
        currentPage: 1,
        pageSize: 10
    })

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>
    
    return (
        <div>
            {data?.data.map(usage => (
                <div key={usage.id}>
                    {usage.username} - {usage.ip} ({usage.percentageUsed}%)
                </div>
            ))}
        </div>
    )
}
```

#### Search MikroTik Usage Data
```typescript
import { useState } from 'react'
import { useMikrotikStatus } from './_api'

function SearchableMikroTikComponent() {
    const [searchTerm, setSearchTerm] = useState('')
    
    const { data, isLoading, error } = useMikrotikStatus({
        vesselId: 77,
        mode: 'current-session',
        currentPage: 1,
        pageSize: 10,
        username: searchTerm || undefined // Server-side search
    })

    return (
        <div>
            <input
                type="text"
                placeholder="Search by username..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            
            {isLoading && <div>Searching...</div>}
            {error && <div>Error: {error.message}</div>}
            
            {data?.data.map(usage => (
                <div key={usage.id}>
                    {usage.username} - {usage.ip} ({usage.percentageUsed}%)
                </div>
            ))}
        </div>
    )
}
```

#### Get MikroTik Vessels List
```typescript
import { useMikrotikVessels } from './_api'

function MikroTikVesselsComponent() {
    const { data, isLoading, error } = useMikrotikVessels({ all: true })

    if (isLoading) return <div>Loading vessels...</div>
    if (error) return <div>Error: {error.message}</div>
    
    return (
        <div>
            <h3>Available Vessels</h3>
            {data?.data.map(vessel => (
                <div key={vessel.id}>
                    {vessel.vesselName} - {vessel.routerIp}:{vessel.apiPort}
                </div>
            ))}
        </div>
    )
}
```

### Using Services Directly
```typescript
import { apiGetMikrotikStatus, apiGetMikrotikVessels } from './_services'

// Fetch usage data
async function fetchMikroTikUsageData() {
    try {
        const response = await apiGetMikrotikStatus({
            vesselId: 77,
            mode: 'current-session',
            currentPage: 1,
            pageSize: 20,
            username: 'john' // Optional: search by username
        })
        
        if (response.success) {
            console.log('Usage Data:', response.data)
            console.log('Pagination:', response.pagination)
        }
    } catch (error) {
        console.error('Failed to fetch usage data:', error)
    }
}

// Fetch vessels list
async function fetchMikroTikVessels() {
    try {
        const response = await apiGetMikrotikVessels({ all: true })
        
        if (response.success) {
            console.log('Vessels:', response.data)
            console.log('Total vessels:', response.pagination.total)
        }
    } catch (error) {
        console.error('Failed to fetch vessels:', error)
    }
}
```

## Features

- **Real-time Status Monitoring**: Get current session data for active MikroTik connections
- **Historical Data**: Access all-time usage statistics
- **Server-side Search**: Search users by username with debounced input (500ms delay)
- **Pagination Support**: Handle large datasets with built-in pagination
- **Vessel Filtering**: Filter data by specific vessel ID
- **TanStack Query Integration**: Optimized caching and background updates
- **Type Safety**: Full TypeScript support with proper type definitions

## Components

- `MikroTikStatusContainer`: Main container component with vessel selection and data table
- `types.ts`: TypeScript type definitions
- `utils.ts`: Helper functions for data formatting
- `_api/`: React Query hooks for API integration
- `_services/`: API service functions
- `demo.tsx`: Usage examples and demonstrations

## Data Fields Explained

- `id`: Unique identifier for the record
- `vesselName`: Name of the vessel
- `vesselId`: ID of the vessel
- `username`: MikroTik username
- `ip`: IP address of the connection
- `mac`: MAC address of the device
- `uptime`: Session uptime in human-readable format
- `rxMb`: Downloaded data in megabytes
- `txMb`: Uploaded data in megabytes
- `totalAllowedMb`: Total data allowance in megabytes
- `percentageUsed`: Percentage of allowance used (as string)
- `lastUpdated`: Timestamp of last update

## Features

### 🎨 **Modern Design**
- **Gradient backgrounds** and contemporary UI elements
- **DataTable integration** for consistent table experience
- **Smooth animations** with Framer Motion
- **Color-coded usage indicators** for instant status recognition
- **Responsive design** that adapts to all screen sizes
- **Dark mode support** with proper theming

### 🚢 **Vessel Selection**
- **Interactive dropdown** to select vessels
- **Mode selection** (This Session / All Time)
- **Dynamic table display** that appears only after vessel selection
- **Loading states** with professional spinners

### 📊 **Enhanced Data Table**
- **DataTable component** for consistency with other modules
- **Search functionality** to filter by username
- **Sortable columns** for better data navigation
- **Professional table design** with proper spacing
- **Usage statistics** including:
  - User details with avatar initials
  - Session uptime information
  - Upload/Download data (MB)
  - Total usage vs allowed limits
  - Percentage usage with color-coded badges
- **Empty state handling** with helpful messages

### ⚡ **Interactive Features**
- **Real-time search** with instant filtering
- **Loading indicators** during data fetch
- **Error handling** with user-friendly messages
- **Consistent pagination** (handled by DataTable)
- **Smooth transitions** between states

## Technology Stack

- **React 19** with TypeScript
- **Next.js 15.3** for SSR and routing
- **DataTable** component for table consistency
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **React Icons** for UI icons

## Component Structure

```
mikrotik-status/
├── _components/
│   ├── MikroTikStatusContainer.tsx  # Main container with DataTable
│   └── index.ts                     # Component exports
├── types.ts                         # TypeScript type definitions
├── utils.ts                         # Utility functions and mock data
└── page.tsx                         # Next.js page component
```

## DataTable Integration

The implementation now uses the same DataTable component as other modules like:
- Vessel Overview
- Usage Summary Table  
- Group Overview

This ensures:
- **Consistent UI/UX** across the application
- **Standard pagination** handling
- **Unified sorting** behavior
- **Consistent search** patterns
- **Professional table** appearance

## Key Features Implemented

- ✅ **DataTable integration** for consistency
- ✅ **Vessel dropdown selection**
- ✅ **Show table only after vessel selection**
- ✅ **Enhanced search functionality**
- ✅ **Professional table design**
- ✅ **Loading states and error handling**
- ✅ **Responsive design**
- ✅ **Color-coded usage indicators**
- ✅ **Smooth transitions and animations**
- ✅ **Fixed Radio button functionality**

## Usage Flow

1. **Vessel Selection** - User selects a vessel from dropdown
2. **Mode Selection** - Choose between "This Session" or "All Time"
3. **View Status** - Click button to load usage data
4. **Search & Filter** - Use search box to filter by username
5. **Data Navigation** - Use DataTable features for sorting/pagination

## Fixed Issues

- ✅ **Radio button error** - Fixed onChange handler to pass value directly
- ✅ **Table consistency** - Replaced custom table with DataTable
- ✅ **Search functionality** - Added real-time username filtering
- ✅ **Professional appearance** - Improved design consistency