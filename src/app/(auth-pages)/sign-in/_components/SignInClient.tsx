'use client'

import SignIn from '@/components/auth/SignIn'
import { useSignIn } from '@/hooks/api/useAuth'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import { useSearchParams } from 'next/navigation'
import type { OnSignInPayload } from '@/components/auth/SignIn'

const SignInClient = () => {
    const searchParams = useSearchParams()
    const callbackUrl = searchParams.get(REDIRECT_URL_KEY)
    const signInMutation = useSignIn()

    const handleSignIn = ({
        values,
        setSubmitting,
        setMessage,
    }: OnSignInPayload) => {
        setSubmitting(true)

        signInMutation.mutate(
            { 
                credentials: values, 
                callbackUrl: callbackUrl || undefined 
            },
            {
                onError: (error) => {
                    setMessage(error.message || 'Sign in failed')
                    setSubmitting(false)
                },
                onSuccess: () => {
                    setSubmitting(false)
                    // Success handling is done in the useSignIn hook
                    // If MFA is required, user will be redirected to MFA verification
                    // If no MFA, user will be redirected to dashboard
                }
            }
        )
    }

    return <SignIn onSignIn={handleSignIn} />
}

export default SignInClient
