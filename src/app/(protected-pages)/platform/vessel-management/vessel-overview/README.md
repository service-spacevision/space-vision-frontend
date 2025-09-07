# Vessel Overview Feature

This feature provides a comprehensive vessel management interface for the Space Vision platform.

## Features

### 📊 Vessel Table
- **Responsive data table** with vessel information
- **Search functionality** across vessel name, KITP number, group, and subscription plan
- **Pagination** with configurable page sizes (10, 20, 30, 50, 100 items per page)
- **Status indicators** with color-coded badges (Active, Inactive, Maintenance)
- **Action buttons** for editing and deleting vessels
- **Sort and filter** capabilities

### 🎛️ Filter Sidebar
- **Multi-criteria filtering**:
  - Search by text
  - Filter by status (Active, Inactive, Maintenance)
  - Filter by group (Al Mabrouk, Mediterranean Fleet, etc.)
  - Filter by subscription plan (Basic, Standard, Premium, Unlimited)
  - Date range filtering with preset options or custom date selection
- **Real-time filter application**
- **Filter reset** functionality
- **Active filter count** indicator

### ➕ Add Vessel Modal
- **Form validation** with real-time error feedback
- **Required fields**: Vessel Name, KITP Number, Subscription Plan, Group
- **KITP number validation** (6-12 alphanumeric characters)
- **Responsive modal** design
- **Loading states** during submission

## Project Structure

```
vessel-overview/
├── _components/
│   ├── VesselTable.tsx           # Main data table component
│   ├── AddVesselModal.tsx        # Modal for adding new vessels
│   ├── FilterSidebar.tsx         # Filter controls sidebar
│   ├── VesselOverviewContainer.tsx # Main container component
│   └── index.ts                  # Component exports
├── _store/
│   └── vesselOverviewStore.ts    # Zustand store for state management
├── types.ts                      # TypeScript type definitions
├── utils.ts                      # Utility functions
├── service.ts                    # Mock API service
└── page.tsx                      # Main page component
```

## State Management

The feature uses **Zustand** for state management with the following key features:

- **Persistent filters** - Filter preferences are saved to localStorage
- **Modal state management** - Controls for add vessel modal and filter sidebar
- **Vessel CRUD operations** - Add, update, delete vessel functionality
- **Filter state** - Comprehensive filtering with pagination

### Key Store Functions

```typescript
// Filter management
updateFilter(key, value)    // Update individual filter
setFilters(filters)         // Set multiple filters
resetFilters()             // Reset all filters to defaults

// Modal controls
openAddModal()             // Open add vessel modal
closeAddModal()            // Close add vessel modal
openFilterSidebar()        // Open filter sidebar
closeFilterSidebar()       // Close filter sidebar

// Data operations
setVessels(vessels)        // Set vessel data
addVessel(vesselData)      // Add new vessel
updateVessel(id, updates)  // Update existing vessel
deleteVessel(id)           // Delete vessel
```

## Component Features

### VesselTable
- **Props**: vessels, loading, pagination callbacks, CRUD callbacks
- **Features**: Search, sort, paginate, edit/delete actions
- **Responsive**: Adapts to different screen sizes

### AddVesselModal
- **Validation**: Client-side form validation
- **UX**: Clear error messages and loading states
- **Accessibility**: Proper labels and keyboard navigation

### FilterSidebar
- **Multiple filter types**: Text, select, date range
- **Real-time updates**: Filters apply immediately
- **Visual feedback**: Active filter count and reset options

## Data Types

### Vessel
```typescript
interface Vessel {
    id: string
    vesselName: string
    kitpNumber: string
    subscriptionPlan: string
    group: string
    status: 'active' | 'inactive' | 'maintenance'
    location?: string
    lastActivity?: string
    totalUsage?: number
    createdAt: string
    updatedAt: string
}
```

### Filter Options
```typescript
interface VesselFilterOptions {
    search: string
    status: string
    group: string
    subscriptionPlan: string
    dateRange: string
    startDate?: Date | null
    endDate?: Date | null
    page: number
    pageSize: number
}
```

## Usage Example

```tsx
import { VesselOverviewContainer } from './_components'

export default function VesselOverviewPage() {
    return <VesselOverviewContainer />
}
```

## Mock Data

The feature includes mock data with 5 sample vessels representing different groups and statuses:
- Al Mabrouk I & II (Al Mabrouk group)
- Mediterranean Star (Mediterranean Fleet)
- Atlantic Explorer (Atlantic Group)
- Pacific Voyager (Pacific Vessels)

## Integration Notes

### API Integration
The `service.ts` file provides a mock API service that can be easily replaced with real API calls:

```typescript
// Example real API integration
import { ApiService } from '@/services/ApiService'

export class VesselService {
    static async getVessels(filters: VesselFilterOptions) {
        return await ApiService.get('/api/vessels', { params: filters })
    }
    
    static async addVessel(vesselData: AddVesselFormData) {
        return await ApiService.post('/api/vessels', vesselData)
    }
    
    // ... other methods
}
```

### Styling
The components use the project's existing UI component library:
- **Table** component for data display
- **Card** component for layout containers
- **Button**, **Input**, **Select** for form controls
- **Dialog** for modal overlays
- **Badge** for status indicators

### Responsive Design
- **Mobile-first** approach with responsive breakpoints
- **Collapsible sidebar** on mobile devices
- **Adaptive table** with horizontal scrolling on small screens
- **Touch-friendly** buttons and controls

## Future Enhancements

1. **Export functionality** - Export vessel data to CSV/Excel
2. **Bulk operations** - Select multiple vessels for bulk actions
3. **Advanced analytics** - Usage charts and statistics
4. **Real-time updates** - WebSocket integration for live data
5. **Import vessels** - Bulk import from CSV files
6. **Vessel details page** - Detailed view with usage history
7. **Map integration** - Show vessel locations on map
8. **Notifications** - Alerts for vessel status changes
