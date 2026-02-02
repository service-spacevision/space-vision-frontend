import AxiosBase from './axios/AxiosBase'
import { AxiosError } from 'axios'

import type {
    SignInCredential,
    BackendSignInResponse,
    BackendProfileResponse,
    SignInResponse,
    SignUpCredential,
    ForgotPassword,
    ForgotPasswordResponse,
    ResetPassword,
    ResetPasswordResponse,
    SignUpResponse,
    MfaVerificationRequest,
    MfaVerificationResponse,
} from '@/@types/auth'

export async function apiSignIn(data: SignInCredential): Promise<SignInResponse & { mfaEnabled?: boolean }> {
    try {
        const response = await AxiosBase.post<BackendSignInResponse>('/api/auth/login', data)
        
        if (!response.data.success || !response.data.data) {
            throw new Error(response.data.message || 'Login failed')
        }

        const { user, token, mfaEnabled } = response.data.data

        // Transform backend response to our frontend format
        return {
            token,
            mfaEnabled, // Include MFA enabled flag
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

export async function apiForgotPassword(data: ForgotPassword): Promise<ForgotPasswordResponse> {
    try {
        const response = await AxiosBase.post<ForgotPasswordResponse>('/api/auth/forgot-password', data)
        
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to send password reset email')
        }
        
        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}

export async function apiResetPassword(data: ResetPassword): Promise<ResetPasswordResponse> {
    try {
        const response = await AxiosBase.post<ResetPasswordResponse>('/api/auth/reset-password', {
            token: data.token,
            newPassword: data.newPassword
        })
        
        if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to reset password')
        }
        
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

export async function apiVerifyMfa(data: MfaVerificationRequest): Promise<MfaVerificationResponse> {
    try {
        const response = await AxiosBase.post<MfaVerificationResponse>('/api/auth/verify-mfa', data)
        
        if (!response.data.success) {
            throw new Error(response.data.message || 'MFA verification failed')
        }

        return response.data
    } catch (error) {
        if (error instanceof AxiosError && error.response?.data?.message) {
            throw new Error(error.response.data.message)
        }
        throw new Error('Network error or server unavailable')
    }
}
