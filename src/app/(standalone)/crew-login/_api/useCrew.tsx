"use client"

import { useMutation } from '@tanstack/react-query'
import { Notification, toast } from '@/components/ui'
import { apiCrewLogin, CrewLoginRequest } from '../_services/CrewService'

// Query Keys
export const crewKeys = {
    all: ['crew'] as const,
    login: () => [...crewKeys.all, 'login'] as const,
}

// Crew Login Mutation
export const useCrewLogin = () => {
    return useMutation({
        mutationFn: (loginData: CrewLoginRequest) => apiCrewLogin(loginData),
        onSuccess: (data) => {
            if (data.success) {
                toast.push(
                    <Notification title="Success" type="success">
                        Welcome aboard! Login successful.
                    </Notification>
                )
            }
        },
        onError: (error: unknown) => {
            console.error('Crew login failed:', error)
            
            // Handle 401 Unauthorized
            if (error && typeof error === 'object' && 'response' in error) {
                const axiosError = error as { response?: { status?: number; data?: { message?: string } }; message?: string }
                
                if (axiosError?.response?.status === 401) {
                    toast.push(
                        <Notification title="Unauthorized Access" type="danger" duration={5000}>
                            Invalid username or password. Please check your credentials and try again.
                        </Notification>
                    )
                    return
                }
                
                // Handle other errors with message
                const errorMessage = axiosError?.response?.data?.message || axiosError?.message || 'An unexpected error occurred'
                toast.push(
                    <Notification title="Login Failed" type="danger" duration={5000}>
                        {errorMessage}
                    </Notification>
                )
                return
            }
            
            // Fallback error
            toast.push(
                <Notification title="Login Failed" type="danger" duration={5000}>
                    An unexpected error occurred. Please try again.
                </Notification>
            )
        },
    })
}
