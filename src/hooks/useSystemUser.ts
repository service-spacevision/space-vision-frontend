import { useAuthStore } from '@/store/authStore'

/**
 * Hook to check if the logged-in user is a system user
 * A system user is defined as a user whose role has isSystem: true
 * @returns boolean indicating if the user is a system user
 */
export const useSystemUser = (): boolean => {
    const { user } = useAuthStore()
    
    // User is a system user if their role has isSystem set to true
    return !!(user?.role?.isSystem)
}

/**
 * Hook to get the current user's role information
 * @returns role object or null if not available
 */
export const useUserRole = () => {
    const { user } = useAuthStore()
    
    return user?.role || null
}