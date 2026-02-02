# Mikrotik Vessels Management Module

This module provides a complete interface for managing Mikrotik router configurations and API connections for vessels.

## Features

- **List Vessels**: View all configured Mikrotik vessels with pagination
- **Search & Filter**: Search by vessel name and router IP address
- **Add Vessels**: Create new Mikrotik vessel configurations
- **Edit Vessels**: Update existing vessel configurations
- **Delete Vessels**: Remove vessel configurations
- **Real-time Updates**: Automatic data refresh after operations

## API Endpoints

The module integrates with the following REST API endpoints:

### GET `/api/mikrotik-vessels/`
Retrieves all Mikrotik vessels with optional filtering and pagination.

**Query Parameters:**
- `vesselName` (optional): Filter by vessel name
- `routerIp` (optional): Filter by router IP address
- `currentPage` (optional): Page number for pagination
- `pageSize` (optional): Number of items per page

**Response:**
```json
{
  "success": true,
  "message": "Mikrotik vessels retrieved successfully",
  "data": [
    {
      "id": 104,
      "vesselName": "HELLO",
      "routerIp": "192.168.0.1",
      "apiPort": 8728,
      "createdAt": "2025-09-26T02:58:03.039Z",
      "updatedAt": "2025-09-26T02:58:03.039Z"
    }
  ],
  "pagination": {
    "total": 29,
    "page": 1,
    "pageSize": 1
  }
}
```

### POST `/api/mikrotik-vessels/`
Creates a new Mikrotik vessel configuration.

**Request Body:**
```json
{
  "vesselName": "New Vessel",
  "routerIp": "192.168.1.1",
  "apiPort": 8728
}
```

### PUT `/api/mikrotik-vessels?vesselName={vesselName}`
Updates an existing Mikrotik vessel configuration.

**Request Body:**
```json
{
  "vesselName": "Updated Vessel Name",
  "routerIp": "192.168.1.2",
  "apiPort": 8729
}
```

### DELETE `/api/mikrotik-vessels?vesselName={vesselName}`
Deletes a Mikrotik vessel configuration.

## Module Structure

```
mikrotik-vessels/
├── page.tsx                 # Main page component
├── types.ts                 # TypeScript interfaces
├── utils.ts                 # Utility functions
├── _api/
│   └── useMikrotikVessels.ts # React Query hooks
├── _components/
│   ├── MikrotikVesselsTable.tsx      # DataTable component
│   ├── AddMikrotikVesselModal.tsx    # Add vessel modal
│   ├── EditMikrotikVesselModal.tsx   # Edit vessel modal
│   └── index.ts             # Component exports
├── _services/
│   └── mikrotikVesselsService.ts     # API service functions
└── _store/
    ├── mikrotikVesselsStore.ts       # Zustand store
    └── index.ts             # Store exports
```

## Key Components

### MikrotikVesselsTable
- Displays vessels in a DataTable with sorting and pagination
- Includes search functionality for vessel name and router IP
- Provides action dropdown for edit/delete operations
- Shows vessel details, router IP, API port, and timestamps

### AddMikrotikVesselModal
- Form for creating new vessel configurations
- Includes validation for vessel name, IP address, and port
- Shows success/error notifications

### EditMikrotikVesselModal
- Form for updating existing vessel configurations
- Pre-populated with current vessel data
- Same validation as add modal

## State Management

The module uses Zustand for local state management:
- Modal open/close states
- Selected vessel for editing
- Form data management

## Data Fetching

Uses React Query (TanStack Query) for:
- Caching API responses
- Automatic background refetching
- Optimistic updates
- Error handling

## Validation

Client-side validation includes:
- Required field validation
- IP address format validation
- Port range validation (1-65535)
- Real-time error clearing

## Usage

Import and use the main page component:

```tsx
import MikrotikVesselsPage from './path/to/mikrotik-vessels/page'

// Use in your routing
<Route path="/mikrotik-vessels" component={MikrotikVesselsPage} />
```

## Dependencies

- React Query for data fetching
- Zustand for state management
- React Hook Form for form handling
- Lodash for debouncing search inputs
- Custom UI components from `@/components/ui`