import AxiosBase from './axios/AxiosBase'
import { AxiosError } from 'axios'

import type {
    SignInCredential,
    BackendSignInResponse,
    BackendProfileResponse,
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
                userId: user.id.toString(),
                userName: user.username, // Use username instead of fullName
                authority: [user.role.name], // Convert role to authority array
                avatar: user.profilePicture,
                email: user.email,
                organizationId: user.role.organizationId, // Include organizationId from role
                role: user.role, // Preserve the complete role object
                permissions: user.permissions ? {
                    component_permissions: user.permissions.component_permissions || [],
                    navigation_permissions: user.permissions.navigation_permissions || [],
                    api_permissions: user.permissions.api_permissions || null,
                } : undefined // Don't include permissions if not available, will be fetched by usePermissions hook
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

export async function apiGetProfile(): Promise<BackendProfileResponse> {
    try {
        const response = await AxiosBase.get<BackendProfileResponse>('/api/users/profile')
        
        if (!response.data.success || !response.data.data) {
            throw new Error(response.data.message || 'Failed to fetch profile')
        }

        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}
