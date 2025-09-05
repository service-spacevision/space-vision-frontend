import LocalApiService from './LocalApiService'

export async function apiGetNotificationCount() {
    return LocalApiService.fetchDataWithAxios<{
        count: number
    }>({
        url: '/notifications/count',
        method: 'get',
    })
}

export async function apiGetNotificationList() {
    return LocalApiService.fetchDataWithAxios<
        {
            id: string
            target: string
            description: string
            date: string
            image: string
            type: number
            location: string
            locationLabel: string
            status: string
            readed: boolean
        }[]
    >({
        url: '/notifications',
        method: 'get',
    })
}

export async function apiGetSearchResult<T>(params: { query: string }) {
    return LocalApiService.fetchDataWithAxios<T>({
        url: '/search',
        method: 'get',
        params,
    })
}
