import axios from 'axios'
import appConfig from '@/configs/app.config'

const LocalAxiosBase = axios.create({
    timeout: 60000,
    baseURL: appConfig.localApiPrefix,
    withCredentials: false, // Local API doesn't need credentials
})

// Simple interceptors for local API
LocalAxiosBase.interceptors.request.use(
    (config) => {
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
)

LocalAxiosBase.interceptors.response.use(
    (response) => response,
    (error) => {
        return Promise.reject(error)
    },
)

export default LocalAxiosBase
