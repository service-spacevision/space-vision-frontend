export type SignInCredential = {
    email: string
    password: string
}

export type BackendUser = {
    id: string
    email: string
    fullName: string
    username: string
    roleId: string
    isActive: boolean
    isEmailVerified: boolean
    mfaEnabled: boolean
    lastLoginAt: string
    profilePicture: string | null
    bio: string | null
    preferences: Record<string, unknown> | null
    createdAt: string
    updatedAt: string
    role: {
        id: string
        name: string
        displayName: string
        permissions: string[]
    }
}

export type BackendSignInResponse = {
    success: boolean
    message: string
    data?: {
        user: BackendUser
        token: string
        sessionId: string
    }
}

export type SignInResponse = {
    token: string
    user: {
        userId: string
        userName: string
        authority: string[]
        avatar: string | null
        email: string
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

export type ResetPassword = {
    newPassword: string
    confirmPassword: string
    token: string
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
}

export type Token = {
    accessToken: string
    refereshToken?: string
}


