import LocalAxiosBase from './axios/LocalAxiosBase'
import type { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios'

const LocalApiService = {
    fetchDataWithAxios<Response = unknown, Request = Record<string, unknown>>(
        param: AxiosRequestConfig<Request>,
    ) {
        return new Promise<Response>((resolve, reject) => {
            LocalAxiosBase(param)
                .then((response: AxiosResponse<Response>) => {
                    resolve(response.data)
                })
                .catch((errors: AxiosError) => {
                    reject(errors)
                })
        })
    },
}

export default LocalApiService
