'use client'

import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Button from '@/components/ui/Button'
import OTPInput from '@/components/shared/OtpInput'
import Alert from '@/components/ui/Alert'
import { HiOutlineShieldCheck } from 'react-icons/hi'
import type { ZodType } from 'zod'

type MfaFormData = {
    mfaCode: string
}

export type OnMfaVerifyPayload = {
    values: MfaFormData
    setSubmitting: (submitting: boolean) => void
    setMessage: (message: string) => void
}

interface MfaVerificationProps {
    onVerify: (payload: OnMfaVerifyPayload) => void
    onCancel?: () => void
    loading?: boolean
    message?: string
    className?: string
}

const validationSchema: ZodType<MfaFormData> = z.object({
    mfaCode: z.string().min(6, { message: 'MFA code must be 6 digits' }).max(6, { message: 'MFA code must be 6 digits' }),
})

const MfaVerification = ({
    onVerify,
    onCancel,
    loading = false,
    message = '',
    className = '',
}: MfaVerificationProps) => {
    const [submitting, setSubmitting] = useState(false)

    const {
        control,
        formState: { errors, isValid },
        handleSubmit,
        watch,
    } = useForm<MfaFormData>({
        resolver: zodResolver(validationSchema),
        defaultValues: {
            mfaCode: '',
        },
        mode: 'onChange',
    })

    const mfaCode = watch('mfaCode')

    const onSubmit = (values: MfaFormData) => {
        onVerify({
            values,
            setSubmitting,
            setMessage: () => {}, // Message handling is done by parent
        })
    }

    return (
        <div className={`max-w-md mx-auto ${className}`}>
            <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                        <HiOutlineShieldCheck className="w-8 h-8 text-blue-600" />
                    </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Two-Factor Authentication
                </h3>
                <p className="text-gray-600">
                    Enter the 6-digit code from your authenticator app to complete sign in.
                </p>
            </div>

            {message && (
                <Alert
                    showIcon
                    className="mb-6"
                    type="danger"
                >
                    {message}
                </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
                        Authentication Code
                    </label>
                    <Controller
                        name="mfaCode"
                        control={control}
                        render={({ field }) => (
                            <div className="flex justify-center">
                                <OTPInput
                                    length={6}
                                    value={field.value}
                                    onChange={field.onChange}
                                    autoFocus
                                    invalid={Boolean(errors.mfaCode)}
                                    disabled={loading || submitting}
                                />
                            </div>
                        )}
                    />
                    {errors.mfaCode && (
                        <p className="mt-2 text-sm text-red-600 text-center">
                            {errors.mfaCode.message}
                        </p>
                    )}
                </div>

                <div className="space-y-3">
                    <Button
                        block
                        variant="solid"
                        type="submit"
                        disabled={!isValid || mfaCode.length !== 6}
                        loading={loading || submitting}
                    >
                        Verify & Continue
                    </Button>

                    {onCancel && (
                        <Button
                            block
                            variant="plain"
                            type="button"
                            onClick={onCancel}
                            disabled={loading || submitting}
                        >
                            Cancel
                        </Button>
                    )}
                </div>
            </form>

            <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                    Having trouble? Check that your device&apos;s time is correct and try again.
                </p>
            </div>
        </div>
    )
}

export default MfaVerification