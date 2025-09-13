# MikroTik Usage Status Feature

A modern, attractive interface for monitoring MikroTik bandwidth usage and session details for vessels, built with DataTable component for consistency with other modules.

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