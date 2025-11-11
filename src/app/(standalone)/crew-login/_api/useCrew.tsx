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
        onError: (error) => {
            console.error('Crew login failed:', error)
            toast.push(
                <Notification title="Login Failed" type="danger">
                    Please check your credentials and try again.
                </Notification>
            )
        },
    })
}
