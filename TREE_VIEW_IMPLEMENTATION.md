# Vessel Groups Tree View Implementation

## Overview
This implementation adds a tree view for displaying vessels grouped by groups, alongside the existing table view. Users can toggle between table and tree views to see the data in different formats.

## Features Implemented

### 1. New API Integration
- **Endpoint**: `/api/vessels/grouped`
- **Service**: `apiGetGroupedVessels()` in `groupService.ts`
- **Hook**: `useGroupedVessels()` in `useGroup.tsx`
- **Types**: Added `Vessel`, `GroupWithVessels`, `GetGroupedVesselsResponse`, and `GetGroupedVesselsParams` types

### 2. Tree View Component (`GroupedVesselsTreeView.tsx`)
- **Expandable/Collapsible Groups**: Click chevron icons to expand/collapse groups
- **Expand All/Collapse All**: Buttons to quickly expand or collapse all groups
- **Search Functionality**: Search across group names and vessel details with debounced input
- **Auto-expansion**: Groups with search matches automatically expand
- **Action Menus**: Dropdown menus for group and vessel actions (edit/delete)
- **Visual Hierarchy**: Clear visual distinction between groups and vessels
- **Empty States**: Proper empty states for no groups or no vessels in a group
- **Loading States**: Skeleton loading animation while data is fetching

### 3. View Toggle Component (`ViewToggle.tsx`)
- **Dual Mode**: Switch between "Table View" and "Tree View"
- **Visual Feedback**: Active view is highlighted
- **Consistent Styling**: Matches the application's design system

### 4. Enhanced Store (`groupOverviewStore.ts`)
- **View State**: Persists current view mode (table/tree)
- **Separate Filters**: Independent filter states for table and tree views
- **Actions**: New actions for updating tree view filters and view mode

### 5. Updated Container Component
- **Conditional Rendering**: Shows table or tree view based on current mode
- **Unified Actions**: Edit and delete actions work from both views
- **Error Handling**: Proper error states for both API endpoints
- **Cache Management**: Invalidates both APIs when data changes

## User Experience Improvements

### Visual Design
- **Modern Icons**: Uses Hero Icons for consistent iconography
- **Color Coding**: Groups and vessels have distinct visual identities
- **Responsive Layout**: Works well on different screen sizes
- **Dark Mode Support**: Full dark mode compatibility

### Interaction Design
- **Intuitive Navigation**: Clear expand/collapse controls
- **Quick Actions**: Easy access to edit/delete operations
- **Smart Search**: Auto-expands relevant groups when searching
- **Keyboard Friendly**: Proper focus management

### Performance
- **Debounced Search**: Prevents excessive API calls while typing
- **Conditional Loading**: Only loads data for the active view
- **Optimized Queries**: Smart cache invalidation and query keys
- **Lazy Rendering**: Efficient rendering of large datasets

## Technical Implementation

### State Management
```typescript
// Separate filter states for different views
filters: GroupFilterOptions          // For table view
treeViewFilters: GetGroupedVesselsParams  // For tree view
currentView: ViewMode               // Current active view
```

### API Optimization
```typescript
// Conditional data fetching based on current view
const vesselGroupsData = useVesselGroups(params, currentView === 'table')
const groupedVesselsData = useGroupedVessels(params, currentView === 'tree')
```

### Cache Strategy
- **Smart Invalidation**: Updates both table and tree data when groups are modified
- **Separate Cache Keys**: Independent cache management for different views
- **Optimistic Updates**: Immediate UI feedback with proper error recovery

## Usage

1. **Switch Views**: Use the toggle buttons in the header to switch between table and tree views
2. **Navigate Groups**: In tree view, click chevron icons to expand/collapse groups
3. **Search**: Use the search bar to find specific groups or vessels
4. **Quick Controls**: Use "Expand All" or "Collapse All" for bulk operations
5. **Actions**: Access edit/delete options via the dropdown menus

This implementation provides a comprehensive solution for viewing vessel groups in both tabular and hierarchical formats, enhancing the user experience with intuitive navigation and powerful search capabilities.