# Vessel Group Overview Feature

This feature provides a comprehensive vessel group management interface for the Space Vision platform, allowing users to create, manage, and organize vessel groups for better fleet control.

## Features

### 📊 Statistics Dashboard
- **Overview cards** showing total groups, active/inactive groups, and total vessels
- **Real-time statistics** with loading states
- **Color-coded indicators** for different statuses

### 🔍 Advanced Filtering
- **Text search** across group name, description, manager, and location
- **Status filtering** (Active, Inactive, All)
- **Flexible sorting** by name, vessel count, creation date, or last activity
- **Pagination controls** with customizable page sizes (10, 20, 50, 100)
- **Filter state persistence** using localStorage

### 📋 Groups Table
- **Responsive data table** with comprehensive group information
- **Group details** including name, description, manager, and location
- **Vessel statistics** showing active, inactive, and maintenance vessel counts
- **Data usage tracking** with formatted display (GB/TB)
- **Status indicators** with color-coded badges
- **Action menus** for editing and deleting groups
- **Empty states** with helpful messages

### ➕ Group Management
- **Add new groups** via modal form with validation
- **Form validation** for required fields and data integrity
- **Confirmation dialogs** for destructive actions
- **Warning messages** when deleting groups with vessels

## Project Structure

```
group-overview/
├── _components/
│   ├── StatsCards.tsx              # Statistics overview cards
│   ├── FilterSection.tsx           # Advanced filtering controls
│   ├── GroupsTable.tsx             # Main data table component
│   ├── AddGroupModal.tsx           # Modal for creating new groups
│   ├── DeleteGroupModal.tsx        # Confirmation modal for deletion
│   ├── GroupOverviewContainer.tsx  # Main container component
│   └── index.ts                    # Component exports
├── _store/
│   └── groupOverviewStore.ts       # Zustand store for state management
├── types.ts                        # TypeScript type definitions
├── utils.ts                        # Utility functions for filtering and sorting
└── page.tsx                        # Main page component
```

## State Management

The feature uses **Zustand** for state management with the following key features:

- **Persistent filters** - Filter preferences saved to localStorage
- **Modal state management** - Controls for add/delete modals
- **Group CRUD operations** - Create, update, delete functionality
- **Statistics calculation** - Real-time stats computation
- **Loading states** - UI feedback during data operations

### Key Store Functions

```typescript
// Data management
setGroups(groups)              // Set group data
addGroup(groupData)            // Add new group
updateGroup(id, updates)       // Update existing group
deleteGroup(id)                // Delete group

// Filter management
updateFilter(key, value)       // Update individual filter
setFilters(filters)            // Set multiple filters
resetFilters()                 // Reset all filters to defaults

// Modal controls
openAddModal()                 // Open add group modal
closeAddModal()                // Close add group modal
openDeleteModal(group)         // Open delete confirmation modal
closeDeleteModal()             // Close delete modal
```

## Data Types

### VesselGroup
```typescript
interface VesselGroup {
    id: string
    name: string
    description?: string
    vesselCount: number
    status: 'active' | 'inactive'
    createdAt: string
    updatedAt: string
    activeVessels: number
    inactiveVessels: number
    maintenanceVessels: number
    totalDataUsage: number
    lastActivity?: string
    manager?: string
    location?: string
}
```

### Filter Options
```typescript
interface GroupFilterOptions {
    search: string
    status: string
    sortBy: 'name' | 'vesselCount' | 'createdAt' | 'lastActivity'
    sortOrder: 'asc' | 'desc'
    page: number
    pageSize: number
}
```

## Component Features

### StatsCards
- Displays key metrics in card format
- Loading skeleton states
- Color-coded icons for different metrics
- Responsive grid layout

### FilterSection
- Comprehensive filtering controls
- Real-time search with debouncing
- Sort direction toggle buttons
- Clear filters functionality
- Results count display

### GroupsTable
- Sortable and filterable data table
- Action dropdowns for each row
- Pagination with customizable page sizes
- Empty states with contextual messaging
- Loading skeletons during data fetch

### AddGroupModal
- Form validation with error messages
- Required field indicators
- Input sanitization
- Loading states during submission

### DeleteGroupModal
- Confirmation dialog with warning messages
- Special warnings for groups with vessels
- Clear action buttons
- Prevention of accidental deletions

## Mock Data

The feature includes comprehensive mock data with 6 sample groups:
- Al Mabrouk Fleet (12 vessels)
- Mediterranean Fleet (8 vessels)
- Atlantic Group (5 vessels)
- Pacific Vessels (15 vessels)
- Nordic Express (3 vessels, inactive)
- Red Sea Operations (7 vessels)

## Usage Example

```tsx
import { GroupOverviewContainer } from './_components'

export default function GroupOverviewPage() {
    return <GroupOverviewContainer />
}
```

## Integration Notes

- **API Ready**: Mock data can be easily replaced with real API calls
- **Type Safe**: Full TypeScript coverage with proper type definitions
- **Responsive**: Mobile-first design with responsive breakpoints
- **Accessible**: Proper ARIA labels and keyboard navigation
- **Theme Support**: Dark/light mode compatibility
- **Performance**: Optimized with useMemo and efficient re-renders

## Future Enhancements

1. **Bulk Operations**: Select multiple groups for batch actions
2. **Export Functionality**: Export group data to CSV/Excel
3. **Advanced Analytics**: Charts and graphs for group performance
4. **Group Templates**: Pre-configured group templates
5. **Drag & Drop**: Reorder groups with drag and drop
6. **Integration**: Connect with vessel assignment workflows
7. **Notifications**: Real-time updates and notifications
8. **Audit Trail**: Track changes and modifications
9. **Custom Fields**: User-defined group properties
10. **Advanced Search**: Full-text search with filters
