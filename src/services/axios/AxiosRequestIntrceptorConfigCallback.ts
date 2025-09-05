import type { InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/store/authStore'

const AxiosRequestIntrceptorConfigCallback = (
    config: InternalAxiosRequestConfig,
) => {
    /** handle config mutatation here before request to server */
    
    // Get token from store
    const token = useAuthStore.getState().token?.accessToken
    
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
}

export default AxiosRequestIntrceptorConfigCallback
