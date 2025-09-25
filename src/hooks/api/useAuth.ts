'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { apiSignIn, apiSignUp, apiForgotPassword, apiResetPassword } from '@/services/AuthService'
import { useAuthStore } from '@/store/authStore'
import { usePreLoginCleanup } from '@/hooks/usePreLoginCleanup'
import type { SignInCredential, SignUpCredential, ForgotPassword, ResetPassword } from '@/@types/auth'

interface SignInParams {
    credentials: SignInCredential
    callbackUrl?: string
}

// Sign In Mutation
export const useSignIn = () => {
    const router = useRouter()
    const queryClient = useQueryClient()
    const { setAuth, setLoading } = useAuthStore()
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
                setAuth(data.user, { accessToken: data.token })
                queryClient.invalidateQueries()

                // Redirect to callback URL or dashboard
                const redirectUrl = callbackUrl || '/dashboards/analytic'
                router.push(redirectUrl)
            }
        },
        onError: (error) => {
            setLoading(false)
            console.error('Sign in error:', error)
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
        },
        onError: (error) => {
            console.error('Sign up failed:', error)
        },
    })
}

// Forgot Password Mutation
export const useForgotPassword = <T = unknown>() => {
    return useMutation({
        mutationFn: (data: ForgotPassword) => apiForgotPassword<T>(data),
        onError: (error) => {
            console.error('Forgot password failed:', error)
        },
    })
}

// Reset Password Mutation
export const useResetPassword = <T = unknown>() => {
    return useMutation({
        mutationFn: (data: ResetPassword) => apiResetPassword<T>(data),
        onError: (error) => {
            console.error('Reset password failed:', error)
        },
    })
}