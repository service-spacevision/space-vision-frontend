import AxiosBase from './axios/AxiosBase'
import { AxiosError } from 'axios'

import type {
    SignInCredential,
    BackendSignInResponse,
    SignInResponse,
    SignUpCredential,
    ForgotPassword,
    ResetPassword,
    SignUpResponse,
} from '@/@types/auth'

export async function apiSignIn(data: SignInCredential): Promise<SignInResponse> {
    try {
        const response = await AxiosBase.post<BackendSignInResponse>('/api/auth/login', data)
        
        if (!response.data.success || !response.data.data) {
            throw new Error(response.data.message || 'Login failed')
        }

        const { user, token } = response.data.data

        // Transform backend response to our frontend format
        return {
            token,
            user: {
                userId: user.id,
                userName: user.fullName,
                authority: [user.role.name], // Convert role to authority array
                avatar: user.profilePicture,
                email: user.email,
            }
        }
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}

export async function apiSignUp(data: SignUpCredential) {
    try {
        const response = await AxiosBase.post<SignUpResponse>('/api/auth/register', data)
        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}

export async function apiForgotPassword<T = unknown>(data: ForgotPassword) {
    try {
        const response = await AxiosBase.post<T>('/api/auth/forgot-password', data)
        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}

export async function apiResetPassword<T = unknown>(data: ResetPassword) {
    try {
        const response = await AxiosBase.post<T>('/api/auth/reset-password', data)
        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}
