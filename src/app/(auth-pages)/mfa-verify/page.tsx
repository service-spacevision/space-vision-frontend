'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import MfaVerification from '@/components/auth/MfaVerification'
import { useMfaVerification } from '@/hooks/api/useAuth'
import { useAuthStore } from '@/store/authStore'
import type { OnMfaVerifyPayload } from '@/components/auth/MfaVerification'

const MfaVerifyPage = () => {
    const router = useRouter()
    const [message, setMessage] = useState('')
    const mfaVerificationMutation = useMfaVerification()
    const { mfaPending, pendingAuthData, clearAuth } = useAuthStore()

    // Redirect if no pending MFA verification
    useEffect(() => {
        if (!mfaPending || !pendingAuthData) {
            router.push('/sign-in')
        }
    }, [mfaPending, pendingAuthData, router])

    const handleMfaVerify = ({ values, setSubmitting }: OnMfaVerifyPayload) => {
        setSubmitting(true)
        setMessage('')

        mfaVerificationMutation.mutate(
            { mfaCode: values.mfaCode },
            {
                onError: (error) => {
                    setMessage(error.message || 'MFA verification failed')
                    setSubmitting(false)
                },
                onSuccess: () => {
                    setSubmitting(false)
                }
            }
        )
    }

    const handleCancel = () => {
        // Clear auth state and return to sign in
        clearAuth()
        router.push('/sign-in')
    }

    if (!mfaPending || !pendingAuthData) {
        return null // Will redirect via useEffect
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-lg w-[800px] space-y-8">
                <div className="bg-white rounded-lg shadow-md p-8">
                    <MfaVerification
                        onVerify={handleMfaVerify}
                        onCancel={handleCancel}
                        loading={mfaVerificationMutation.isPending}
                        message={message}
                    />
                </div>
            </div>
        </div>
    )
}

export default MfaVerifyPage