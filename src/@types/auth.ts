export type SignInCredential = {
    email: string
    password: string
}

export type BackendUser = {
    id: number
    email: string
    fullName: string
    username: string
    roleId: number
    isActive: boolean
    isEmailVerified: boolean
    mfaEnabled: boolean
    mfaSecret?: string | boolean
    organizationId?: number
    lastLoginAt: string
    profilePicture: string | null
    bio: string | null
    preferences: Record<string, unknown> | null
    createdAt: string
    updatedAt: string
    role: {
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
    permissions: {
        id: number
        roleId: number
        api_permissions: string[] | null
        component_permissions: string[]
        navigation_permissions: string[]
        updatedAt: string
    } | null
}

export type BackendSignInResponse = {
    success: boolean
    message: string
    data?: {
        user: BackendUser
        token: string
        sessionId: number
        mfaEnabled?: boolean
    }
}

export type BackendProfileResponse = {
    success: boolean
    message: string
    data: BackendUser
}

export type SignInResponse = {
    token: string
    user: {
        userId: string
        userName: string
        authority: string[]
        avatar: string | null
        email: string
        organizationId?: number | null
        role?: {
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
        permissions?: {
            component_permissions: string[]
            navigation_permissions: string[]
            api_permissions: string[] | null
        }
    }
}

export type SignUpResponse = {
    status: string
    message: string
}

export type SignUpCredential = {
    userName: string
    email: string
    password: string
}

export type ForgotPassword = {
    email: string
}

export type ForgotPasswordResponse = {
    success: boolean
    message: string
}

export type ResetPassword = {
    newPassword: string
    confirmPassword: string
    token: string
}

export type ResetPasswordResponse = {
    success: boolean
    message: string
}

export type MfaVerificationRequest = {
    mfaCode: string
}

export type MfaVerificationResponse = {
    success: boolean
    message: string
}

export type AuthRequestStatus = 'success' | 'failed' | ''

export type AuthResult = Promise<{
    status: AuthRequestStatus
    message: string
}>

export type User = {
    userId?: string | null
    avatar?: string | null
    userName?: string | null
    email?: string | null
    authority?: string[]
    organizationId?: number | null
    role?: {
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
    permissions?: {
        component_permissions: string[]
        navigation_permissions: string[]
        api_permissions: string[] | null
    }
}

export type Token = {
    accessToken: string
    refereshToken?: string
}


