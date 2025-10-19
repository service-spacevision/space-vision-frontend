'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { usePermissions } from './usePermissions'
import { getNavigationKeyFromPath } from '@/utils/routePermissions'
import navigationConfig from '@/configs/navigation.config'

/**
 * A hook that logs permissions debug information for troubleshooting.
 * Only import this hook in development environments or when debugging.
 */
export function useDebugPermissions() {
  const pathname = usePathname()
  const { 
    navigationPermissions, 
    isPermissionsLoading,
    componentPermissions,
    apiPermissions
  } = usePermissions()

  useEffect(() => {
    if (!isPermissionsLoading) {
      const navKey = getNavigationKeyFromPath(navigationConfig, pathname)
      
      console.group('🔒 Permission Debug Info')
      console.log('Current path:', pathname)
      console.log('Navigation key for path:', navKey)
      console.log('Has navigation permission:', navKey ? navigationPermissions.includes(navKey) : 'No key found')
      console.log('Total navigation permissions:', navigationPermissions.length)
      console.log('Navigation permissions:', navigationPermissions)
      console.log('Total component permissions:', componentPermissions.length)
      console.log('Total API permissions:', apiPermissions.length)
      console.groupEnd()
    }
  }, [pathname, navigationPermissions, componentPermissions, apiPermissions, isPermissionsLoading])

  // This hook doesn't return anything as it's for debugging only
  return null
}

export default useDebugPermissions