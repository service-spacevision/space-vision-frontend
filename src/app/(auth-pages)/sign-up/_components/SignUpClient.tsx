'use client'

import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import SignUp from '@/components/auth/SignUp'
import { useSignUp } from '@/hooks/api'
import { useRouter } from 'next/navigation'
import type { OnSignUpPayload } from '@/components/auth/SignUp'

const SignUpClient = () => {
    const router = useRouter()
    const signUpMutation = useSignUp()

    const handlSignUp = async ({
        values,
        setSubmitting,
        setMessage,
    }: OnSignUpPayload) => {
        setSubmitting(true)
        
        signUpMutation.mutate(values, {
            onSuccess: () => {
                toast.push(
                    <Notification title="Account created!" type="success">
                        You can now sign in from our sign in page
                    </Notification>,
                )
                router.push('/sign-in')
                setSubmitting(false)
            },
            onError: (error) => {
                setMessage(error instanceof Error ? error.message : String(error))
                setSubmitting(false)
            },
        })
    }

    return <SignUp onSignUp={handlSignUp} />
}

export default SignUpClient
