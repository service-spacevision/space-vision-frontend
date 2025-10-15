'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { apiSignIn, apiSignUp, apiForgotPassword, apiResetPassword, apiVerifyMfa } from '@/services/AuthService'
import { useAuthStore } from '@/store/authStore'
import { usePreLoginCleanup } from '@/hooks/usePreLoginCleanup'
import type { SignInCredential, SignUpCredential, ForgotPassword, ResetPassword, MfaVerificationRequest } from '@/@types/auth'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'
import { getFirstAccessibleRoute } from '@/utils/routePermissions'
import navigationConfig from '@/configs/navigation.config'
import appConfig from '@/configs/app.config'

interface SignInParams {
    credentials: SignInCredential
    callbackUrl?: string
}

// Sign In Mutation
export const useSignIn = () => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const { setAuth, setLoading, setMfaPending } = useAuthStore()
    const { clearBeforeLogin } = usePreLoginCleanup()

    return useMutation({
        mutationFn: async ({ credentials }: SignInParams) => {
            setLoading(true)
            try {
                // Clear all persisted stores before login for clean state
                clearBeforeLogin()
                
                const response = await apiSignIn(credentials)
                return response
            } finally {
                setLoading(false)
            }
        },
        onSuccess: (data, { callbackUrl }) => {
            if (data) {
                // Check if MFA is enabled in the response
                if (data.mfaEnabled) {
                    // Set MFA pending state and store auth data temporarily
                    setMfaPending(true, {
                        user: data.user,
                        token: { accessToken: data.token },
                        callbackUrl
                    })
                    // Redirect to MFA verification page
                    router.push('/mfa-verify')
                    showSuccessToast('MFA verification initiated. Please check your authenticator app.', 'MFA Initiated')
                } else {
                    // Complete authentication immediately
                    setAuth(data.user, { accessToken: data.token })
                    queryClient.invalidateQueries()

                    // Determine redirect URL based on permissions
                    let redirectUrl = callbackUrl

                    if (!redirectUrl) {
                        // Get user's navigation permissions
                        const navigationPermissions = data.user?.permissions?.navigation_permissions || []
                        
                        // Find the first accessible route based on permissions
                        const firstAccessibleRoute = getFirstAccessibleRoute(navigationConfig, navigationPermissions)
                        
                        // Use first accessible route or fallback to default
                        redirectUrl = firstAccessibleRoute || appConfig.authenticatedEntryPath
                    }

                    router.push(redirectUrl)
                    showSuccessToast('Sign in successful!', 'Welcome Back')
                }
            }
        },
        onError: (error) => {
            setLoading(false)
            console.error('Sign in error:', error)
            showErrorToast(error, 'There was an error signing in.')
        },
    })
}

// Sign Out Mutation
export const useSignOut = () => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const { clearAllStores } = useAuthStore()

    return useMutation({
        mutationFn: async () => {
            // If you have a sign-out API endpoint, call it here
            // await apiSignOut()
        },
        onSuccess: () => {
            // Clear all stores and cookies on logout
            clearAllStores()
            queryClient.clear()
            router.push('/sign-in')
            showSuccessToast('You have been signed out.', 'Signed Out')
        },
    })
}

// Sign Up Mutation
export const useSignUp = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: SignUpCredential) => apiSignUp(data),
        onSuccess: () => {
            // Invalidate and refetch any user-related queries
            queryClient.invalidateQueries({ queryKey: ['user'] })
            showSuccessToast('Sign up successful! Please sign in to continue.', 'Welcome Aboard')
        },
        onError: (error) => {
            console.error('Sign up failed:', error)
            showErrorToast(error, 'There was an error signing up.')
        },
    })
}

// Forgot Password Mutation
export const useForgotPassword = () => {
    return useMutation({
        mutationFn: (data: ForgotPassword) => apiForgotPassword(data),
        onError: (error) => {
            console.error('Forgot password failed:', error)
            showErrorToast(error, 'There was an error sending the password reset email.')
        },
    })
}

// Reset Password Mutation
export const useResetPassword = () => {
    return useMutation({
        mutationFn: (data: ResetPassword) => apiResetPassword(data),
        onError: (error) => {
            console.error('Reset password failed:', error)
            showErrorToast(error, 'There was an error resetting the password.')
        },
    })
}

// MFA Verification Mutation
export const useMfaVerification = () => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const { setLoading, completeMfaAuth, pendingAuthData } = useAuthStore()

    return useMutation({
        mutationFn: async (data: MfaVerificationRequest) => {
            setLoading(true)
            try {
                const response = await apiVerifyMfa(data)
                return response
            } finally {
                setLoading(false)
            }
        },
        onSuccess: () => {
            // Complete the authentication using stored pending data
            completeMfaAuth()
            queryClient.invalidateQueries()

            // Determine redirect URL based on permissions
            let redirectUrl = pendingAuthData?.callbackUrl

            if (!redirectUrl) {
                // Get user's navigation permissions from the auth store after completion
                const currentUser = useAuthStore.getState().user
                const navigationPermissions = currentUser?.permissions?.navigation_permissions || []
                
                // Find the first accessible route based on permissions
                const firstAccessibleRoute = getFirstAccessibleRoute(navigationConfig, navigationPermissions)
                
                // Use first accessible route or fallback to default
                redirectUrl = firstAccessibleRoute || appConfig.authenticatedEntryPath
            }

            router.push(redirectUrl)
            showSuccessToast('MFA verification successful! You are now signed in.', 'Welcome Back')
        },
        onError: (error) => {
            setLoading(false)
            console.error('MFA verification error:', error)
            showErrorToast(error, 'MFA verification failed')
        },
    })
}