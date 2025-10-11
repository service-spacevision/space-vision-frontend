"use client"

import ApiService from './ApiService'

export interface Role {
    id: number
    name: string
    displayName: string
    description: string
    isActive: boolean
    isSystem: boolean
    createdAt: string
    updatedAt: string
    createdBy: number | null
    organizationName: string | null
    permittedVesselGroups: number[]
    organizationId: number | null
}

export interface Permissions {
    id: number
    roleId: number
    api_permissions: string[] | null
    component_permissions: string[]
    navigation_permissions: string[]
    updatedAt: string
}

export interface UserProfile {
    id: number
    email: string
    fullName: string
    username: string
    roleId: number
    isActive: boolean
    isEmailVerified: boolean
    mfaEnabled: boolean
    mfaSecret: boolean | string // Can be boolean or string from API
    lastLoginAt: string | null
    profilePicture: string | null
    bio: string | null
    preferences: Record<string, unknown> | null
    createdAt: string
    updatedAt: string
    role: Role
    permissions: Permissions
}

export interface GetUserProfileResponse {
    success: boolean
    message: string
    data: UserProfile
}

export interface UpdateUserProfileRequest {
    fullName?: string
    username?: string
    profilePicture?: string
    bio?: string
    isActive?: boolean
    roleId?: number
    mfaEnabled?: boolean
    mfaRegenerate?: boolean
    preferences?: Record<string, unknown>
}

export interface UpdateUserProfileResponse {
    success: boolean
    message: string
    data?: Partial<UserProfile> & {
        totpUrl?: string
    }
}

export interface ChangePasswordRequest {
    currentPassword: string
    newPassword: string
}

export interface ChangePasswordResponse {
    success: boolean
    message: string
}

export const apiGetUserProfile = async (): Promise<GetUserProfileResponse> => {
    return ApiService.fetchDataWithAxios<GetUserProfileResponse>({
        url: '/api/users/profile',
        method: 'get',
    })
}

export const apiUpdateUserProfile = async (
    data: UpdateUserProfileRequest
): Promise<UpdateUserProfileResponse> => {
    return ApiService.fetchDataWithAxios<UpdateUserProfileResponse, UpdateUserProfileRequest>({
        url: '/api/users/profile',
        method: 'put',
        data,
    })
}

export const apiChangePassword = async (
    data: ChangePasswordRequest
): Promise<ChangePasswordResponse> => {
    return ApiService.fetchDataWithAxios<ChangePasswordResponse, ChangePasswordRequest>({
        url: '/api/users/change-password',
        method: 'post',
        data,
    })
}