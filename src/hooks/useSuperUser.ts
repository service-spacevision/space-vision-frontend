import { useAuthStore } from '@/store/authStore'

/**
 * Hook to check if the logged-in user is a super user
 * A super user is defined as a user who has an organizationId
 * @returns boolean indicating if the user is a super user
 */
export const useSuperUser = (): boolean => {
    const { user } = useAuthStore()
    
    // User is a super user if they have an organizationId
    return !!(user?.organizationId)
}

/**
 * Hook to get the current user's organization ID
 * @returns number | null - the organization ID or null if not a super user
 */
export const useOrganizationId = (): number | null => {
    const { user } = useAuthStore()
    
    return user?.organizationId || null
}