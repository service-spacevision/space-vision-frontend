import type { AxiosError } from 'axios'
import { useAuthStore } from '@/store/authStore'

const AxiosResponseIntrceptorErrorCallback = (error: AxiosError) => {
    /** handle response error here */
    console.error('error', error)
    
    // Handle authentication errors
    if (error.response?.status === 401) {
        // Clear auth state and redirect to login
        useAuthStore.getState().clearAuth()
        
        // Only redirect if we're not already on an auth page
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/sign-in')) {
            window.location.href = '/sign-in'
        }
    }
}

export default AxiosResponseIntrceptorErrorCallback
