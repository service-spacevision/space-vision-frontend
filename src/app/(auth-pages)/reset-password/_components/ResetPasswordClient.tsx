'use client'

import ResetPassword from '@/components/auth/ResetPassword'
import { apiResetPassword } from '@/services/AuthService'
import { useSearchParams } from 'next/navigation'
import type { OnResetPasswordSubmitPayload } from '@/components/auth/ResetPassword'

const ResetPasswordClient = () => {
    const searchParams = useSearchParams()

    /** Token or Verification Code ensures the request is tied to the correct user */
    const token = searchParams.get('token')

    const handleResetPassword = async (
        payload: OnResetPasswordSubmitPayload,
    ) => {
        const { values, setSubmitting, setMessage, setResetComplete } = payload
        
        if (!token) {
            setMessage('Invalid or missing reset token')
            return
        }
        
        try {
            setSubmitting(true)
            const response = await apiResetPassword({
                newPassword: values.newPassword,
                confirmPassword: values.confirmPassword,
                token: token,
            })
            
            if (response.success) {
                setResetComplete?.(true)
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An error occurred'
            setMessage(errorMessage)
        } finally {
            setSubmitting(false)
        }
    }

    return <ResetPassword onResetPasswordSubmit={handleResetPassword} />
}

export default ResetPasswordClient
