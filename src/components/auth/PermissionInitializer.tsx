'use client'

import { usePermissionInitializer } from '@/hooks/usePermissionInitializer'

/**
 * Client component that initializes permissions
 * Use this in your root layout
 */
export default function PermissionInitializer() {
  // This hook ensures permissions are validated on app initialization
  usePermissionInitializer()
  
  // This component doesn't render anything
  return null
}