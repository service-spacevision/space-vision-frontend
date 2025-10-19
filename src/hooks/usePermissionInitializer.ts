'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { apiGetProfile } from '@/services/AuthService'

/**
 * Hook to ensure permissions are always valid on app initialization
 * Use this in your root layout to guarantee permissions are loaded properly
 */
export function usePermissionInitializer() {
  const { 
    user, 
    isAuthenticated, 
    permissionsLoading, 
    setPermissionsLoading, 
    updateUserPermissions 
  } = useAuthStore()

  useEffect(() => {
    // Key for tracking app initialization in this session
    const APP_INIT_KEY = 'app_permissions_initialized'
    
    const isFirstLoad = typeof window !== 'undefined' && 
                       !sessionStorage.getItem(APP_INIT_KEY)
    
    // Always validate permissions on first load if authenticated
    const shouldValidatePermissions = isAuthenticated && 
                                    user && 
                                    isFirstLoad && 
                                    !permissionsLoading
    
    const validatePermissions = async () => {
      if (shouldValidatePermissions) {
        console.log('🔒 Validating permissions on app initialization')
        setPermissionsLoading(true)
        
        try {
          const profileResponse = await apiGetProfile()
          const { permissions } = profileResponse.data
          
          updateUserPermissions({
            component_permissions: permissions?.component_permissions || [],
            navigation_permissions: permissions?.navigation_permissions || [],
            api_permissions: permissions?.api_permissions || [],
          })
          
          console.log('✅ Permissions validated successfully')
        } catch (error) {
          console.error('❌ Failed to validate permissions:', error)
        } finally {
          setPermissionsLoading(false)
          // Mark initialization as complete for this session
          if (typeof window !== 'undefined') {
            sessionStorage.setItem(APP_INIT_KEY, 'true')
          }
        }
      }
    }

    validatePermissions()
  }, [isAuthenticated, user, permissionsLoading, setPermissionsLoading, updateUserPermissions])

  return null
}

export default usePermissionInitializer