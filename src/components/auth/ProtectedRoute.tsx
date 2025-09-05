'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

interface ProtectedRouteProps {
    children: React.ReactNode
    requiredAuthority?: string[]
}

const ProtectedRoute = ({ children, requiredAuthority }: ProtectedRouteProps) => {
    const router = useRouter()
    const { isAuthenticated, user, isLoading } = useAuthStore()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/sign-in')
            return
        }

        if (
            requiredAuthority && 
            user && 
            !requiredAuthority.some(role => user.authority?.includes(role))
        ) {
            router.push('/access-denied')
            return
        }
    }, [isAuthenticated, user, isLoading, router, requiredAuthority])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    if (
        requiredAuthority && 
        user && 
        !requiredAuthority.some(role => user.authority?.includes(role))
    ) {
        return null
    }

    return <>{children}</>
}

export default ProtectedRoute
