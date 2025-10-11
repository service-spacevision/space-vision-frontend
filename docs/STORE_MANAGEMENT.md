# Store Management & Cleanup System

## Overview

This document describes the store management and cleanup system implemented for handling Zustand persisted stores in the authentication flow.

## Problem Statement

When using Zustand with persistence, stores retain data across browser sessions. This can cause issues when:
- Users log in with different accounts
- Cached data belongs to previous users
- Store state becomes inconsistent after logout/login cycles

## Solution

We've implemented a comprehensive store cleanup system that provides controlled clearing of persisted stores.

## Architecture

### 1. Store Cleaner Utility (`src/utils/storeCleaner.ts`)

A centralized utility that manages all persisted store keys and provides various cleanup strategies:

```typescript
// Clear all persisted stores
clearAllPersistedStores()

// Clear specific stores
clearSpecificStores(['vessel-status-storage', 'pin-generator-storage'])

// Clear non-auth stores only
clearNonAuthStores()

// Clear only auth stores
clearAuthRelatedStores()
```

### 2. Enhanced Auth Store

The auth store now includes a `clearAllStores()` method that:
- Clears all persisted stores using the utility
- Removes auth cookies
- Ensures complete cleanup

### 3. Pre-Login Cleanup Hook (`src/hooks/usePreLoginCleanup.ts`)

A React hook that provides cleanup utilities:

```typescript
const { clearBeforeLogin, performFullCleanup } = usePreLoginCleanup()

// Use before login to ensure clean state
clearBeforeLogin()

// Use for complete reset
performFullCleanup()
```

### 4. Integrated Auth Hooks

The `useSignIn` and `useSignOut` hooks now automatically handle store cleanup:

- **Sign In**: Clears all stores before authentication for clean state
- **Sign Out**: Clears all stores and cookies on logout

## Usage Examples

### Manual Store Cleanup

```typescript
import { usePreLoginCleanup } from '@/hooks/usePreLoginCleanup'

const MyComponent = () => {
    const { clearBeforeLogin } = usePreLoginCleanup()
    
    const handleManualCleanup = () => {
        clearBeforeLogin()
    }
    
    return <button onClick={handleManualCleanup}>Clear Stores</button>
}
```

### Custom Cleanup in Components

```typescript
import { useAuthStore } from '@/store/authStore'

const MyComponent = () => {
    const { clearAllStores } = useAuthStore()
    
    const handleLogout = () => {
        clearAllStores()
        // Additional logout logic
    }
}
```

## Configuration

### Adding New Persisted Stores

When creating new persisted stores, add their keys to `PERSISTED_STORE_KEYS` in `storeCleaner.ts`:

```typescript
const PERSISTED_STORE_KEYS = [
    'auth-storage',
    'vessel-status-storage', 
    'pin-generator-storage',
    'vessel-overview-storage',
    'group-overview-storage',
    'your-new-store-key', // Add here
] as const
```

### Store Naming Convention

Use descriptive names with `-storage` suffix:
- `auth-storage` for authentication
- `vessel-status-storage` for vessel status filters
- `user-preferences-storage` for user preferences

## Best Practices

### 1. **Automatic Cleanup** (Recommended)
The system automatically clears stores during sign-in/sign-out. This is the safest approach.

### 2. **Selective Cleanup**
Use `clearNonAuthStores()` when you want to preserve auth data but clear everything else.

### 3. **Manual Cleanup**
Use the pre-login cleanup hook for custom cleanup scenarios.

### 4. **Store Design**
When creating new stores:
- Only persist necessary data
- Avoid persisting sensitive information
- Use `partialize` to control what gets persisted

## Security Considerations

- Auth tokens are cleared from both store and cookies
- Sensitive data should not be persisted
- Store cleanup happens before login to prevent data leakage
- Each user gets a clean store state on login

## Migration Guide

### Existing Stores

No changes needed for existing stores. The cleanup system works with any Zustand store using `persist()` middleware.

### Testing

To test the cleanup system:

1. Log in and interact with features that use persisted stores
2. Check localStorage in dev tools to see persisted data
3. Log out and verify all stores are cleared
4. Log in with a different account and verify clean state

## Troubleshooting

### Store Not Being Cleared

1. Verify the store key is added to `PERSISTED_STORE_KEYS`
2. Check if the store is using the `persist` middleware
3. Ensure the correct storage name is configured

### Partial Data Persistence

1. Check the `partialize` configuration in your store
2. Verify custom storage implementations handle `removeItem`

### Browser Compatibility

The system uses `localStorage.removeItem()` which is supported in all modern browsers. For older browsers, consider adding polyfills.

## Performance Impact

- Minimal: Store clearing is O(n) where n is the number of persisted stores
- Cleanup happens during authentication transitions (infrequent)
- No impact on normal application operations

## Future Enhancements

1. **Store Categories**: Group stores by category for more granular control
2. **Conditional Cleanup**: Rules-based cleanup based on user roles
3. **Store Encryption**: Encrypt sensitive persisted data
4. **Cleanup Strategies**: Different strategies for different scenarios