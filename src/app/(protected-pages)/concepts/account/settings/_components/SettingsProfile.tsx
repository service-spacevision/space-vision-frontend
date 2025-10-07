'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import Upload from '@/components/ui/Upload'
import Input from '@/components/ui/Input'
import Avatar from '@/components/ui/Avatar'
import Select from '@/components/ui/Select'
import Badge from '@/components/ui/Badge'
import Switcher from '@/components/ui/Switcher'
import { Form, FormItem } from '@/components/ui/Form'
import { Notification, toast } from '@/components/ui'
import { useUserProfile, useUpdateUserProfile } from '@/hooks/api/useUserProfile'
import { useUserRoles } from '@/app/(protected-pages)/platform/access-control/group-permissions/_api/useRoles'
import { useAuthStore } from '@/store/authStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { HiOutlineUser } from 'react-icons/hi'
import { TbPlus } from 'react-icons/tb'
import { generateQRCodeDataURL } from '@/utils/qrcode'
import type { ZodType } from 'zod'

type SelectOption = {
    value: number
    label: string
    description?: string
}

type ProfileSchema = {
    fullName: string
    username: string
    profilePicture?: string
    bio?: string
    isActive: boolean
    roleId: number | null
    mfaEnabled: boolean
    mfaRegenerate: boolean
}

const validationSchema: ZodType<ProfileSchema> = z.object({
    fullName: z.string().min(1, { message: 'Full name required' }),
    username: z.string().min(1, { message: 'Username required' }),
    profilePicture: z.string().optional(),
    bio: z.string().optional(),
    isActive: z.boolean(),
    roleId: z.number().nullable(),
    mfaEnabled: z.boolean(),
    mfaRegenerate: z.boolean(),
})
.refine(() => {
    // Custom validation is handled in the component logic
    return true;
}, {
    message: "MFA secret regeneration is required",
    path: ["mfaRegenerate"]
})

const SettingsProfile = () => {
    const { data: userProfile } = useUserProfile()
    const updateProfileMutation = useUpdateUserProfile()
    const { data: rolesData, isLoading: rolesLoading } = useUserRoles()
    const { setUser, user } = useAuthStore()
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('')
    // const [currentTotpUrl, setCurrentTotpUrl] = useState<string>('')
    
    console.log({ qrCodeDataUrl });

    // Helper function to check if mfaSecret is true (handles both boolean and string)
    const isMfaSecretConfigured = (mfaSecret: boolean | string | undefined): boolean => {
        if (typeof mfaSecret === 'boolean') return mfaSecret
        if (typeof mfaSecret === 'string') return mfaSecret.toLowerCase() === 'true'
        return false
    }
    

    // Create role options for the select dropdown
    const roleOptions: SelectOption[] = rolesData?.data?.map(role => ({
        value: role.id,
        label: role.displayName || role.name,
        description: role.description || `${role.name} role`
    })) || []

    const beforeUpload = (files: FileList | null) => {
        let valid: string | boolean = true

        const allowedFileType = ['image/jpeg', 'image/png']
        if (files) {
            const fileArray = Array.from(files)
            for (const file of fileArray) {
                if (!allowedFileType.includes(file.type)) {
                    valid = 'Please upload a .jpeg or .png file!'
                }
            }
        }

        return valid
    }

    // Generate QR code from TOTP URL
    const generateQRCode = async (totpUrl: string) => {
        try {
            const dataUrl = await generateQRCodeDataURL(totpUrl, {
                width: 192, // 48 * 4 for better quality
                margin: 1
            })
            setQrCodeDataUrl(dataUrl)
        } catch (error) {
            console.error('Error generating QR code:', error)
        }
    }

    const {
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
        control,
    } = useForm<ProfileSchema>({
        resolver: zodResolver(validationSchema),
        defaultValues: {
            fullName: '',
            username: '',
            profilePicture: '',
            bio: '',
            isActive: true,
            roleId: null,
            mfaEnabled: false,
            mfaRegenerate: false,
        },
    })

    useEffect(() => {
        if (userProfile) {
            reset({
                fullName: userProfile.fullName || '',
                username: userProfile.username || '',
                profilePicture: userProfile.profilePicture || '',
                bio: userProfile.bio || '',
                isActive: userProfile.isActive ?? true,
                roleId: userProfile.roleId || null,
                mfaEnabled: userProfile.mfaEnabled ?? false,
                mfaRegenerate: false,
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userProfile])

    const onSubmit = async (values: ProfileSchema) => {
        try {
            // Check if MFA is being enabled but user hasn't scanned QR code yet
            if (values.mfaEnabled && userProfile && !isMfaSecretConfigured(userProfile.mfaSecret) && !values.mfaRegenerate) {
                // Force user to regenerate MFA secret
                toast.push(
                    <Notification title="MFA Setup Required" type="warning" duration={7000} closable>
                        You must enable &quot;Regenerate MFA Secret&quot; to set up your authenticator app for the first time.
                    </Notification>,
                    { placement: 'top-center' }
                )
                return
            }

            // Convert null to undefined for the API request
            const updateData = {
                ...values,
                roleId: values.roleId ?? undefined
            }
            
            await updateProfileMutation.mutateAsync(updateData, {
                onSuccess: (response) => {
                    console.log('Profile updated successfully:', response.message)
                    
                    // Update the auth store with the new username and profile picture
                    if (user) {
                        setUser({
                            ...user,
                            userName: values.username,
                            avatar: values.profilePicture || null
                        })
                    }

                    // If there's a new TOTP URL in the response, generate a new QR code
                    if (response.data?.totpUrl) {
                        // setCurrentTotpUrl(response.data.totpUrl)
                        generateQRCode(response.data.totpUrl)
                    }

                    // Reset the mfaRegenerate flag after successful update
                    if (values.mfaRegenerate) {
                        reset({
                            ...values,
                            mfaRegenerate: false
                        })
                    }
                },
                onError: (error) => {
                    console.error('Error updating profile:', error)
                }
            })
        } catch (error) {
            console.error('Error updating profile:', error)
        }
    }

    return (
        <>
            <h4 className="mb-8">User Profile</h4>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-8">
                    <Controller
                        name="profilePicture"
                        control={control}
                        render={({ field }) => (
                            <div className="flex items-center gap-4">
                                <Avatar
                                    size={90}
                                    className="border-4 border-white bg-gray-100 text-gray-300 shadow-lg"
                                    icon={<HiOutlineUser />}
                                    src={field.value}
                                />
                                <div className="flex items-center gap-2">
                                    <Upload
                                        showList={false}
                                        uploadLimit={1}
                                        beforeUpload={beforeUpload}
                                        onChange={(files) => {
                                            if (files.length > 0) {
                                                field.onChange(
                                                    URL.createObjectURL(
                                                        files[0],
                                                    ),
                                                )
                                            }
                                        }}
                                    >
                                        <Button
                                            variant="solid"
                                            size="sm"
                                            type="button"
                                            icon={<TbPlus />}
                                        >
                                            Upload Image
                                        </Button>
                                    </Upload>
                                    <Button
                                        size="sm"
                                        type="button"
                                        onClick={() => {
                                            field.onChange('')
                                        }}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        )}
                    />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    <FormItem
                        label="Full Name"
                        invalid={Boolean(errors.fullName)}
                        errorMessage={errors.fullName?.message}
                    >
                        <Controller
                            name="fullName"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="text"
                                    autoComplete="off"
                                    placeholder="Full Name"
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>
                    <FormItem
                        label="Username"
                        invalid={Boolean(errors.username)}
                        errorMessage={errors.username?.message}
                    >
                        <Controller
                            name="username"
                            control={control}
                            render={({ field }) => (
                                <Input
                                    type="text"
                                    autoComplete="off"
                                    placeholder="Username"
                                    {...field}
                                />
                            )}
                        />
                    </FormItem>
                </div>
                <FormItem
                    label="Bio (Optional)"
                    invalid={Boolean(errors.bio)}
                    errorMessage={errors.bio?.message}
                >
                    <Controller
                        name="bio"
                        control={control}
                        render={({ field }) => (
                            <Input
                                type="text"
                                autoComplete="off"
                                placeholder="Enter your bio (optional)"
                                {...field}
                            />
                        )}
                    />
                </FormItem>
                <div className="grid md:grid-cols-2 gap-4">
                    <FormItem
                        label="Role"
                        invalid={Boolean(errors.roleId)}
                        errorMessage={errors.roleId?.message}
                    >
                        <Controller
                            name="roleId"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    placeholder="Select role"
                                    value={field.value ? roleOptions.find(opt => opt.value === field.value) || null : null}
                                    onChange={(option: SelectOption | null) => {
                                        field.onChange(option?.value || null)
                                    }}
                                    options={roleOptions}
                                    isDisabled={true}
                                    isLoading={rolesLoading}
                                />
                            )}
                        />
                    </FormItem>
                    <FormItem
                        label="Active Status"
                        invalid={Boolean(errors.isActive)}
                        errorMessage={errors.isActive?.message}
                    >
                        <Controller
                            name="isActive"
                            control={control}
                            render={({ field }) => (
                                <div className="flex items-center pt-2">
                                    <Badge 
                                        className={`${field.value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                    >
                                        {field.value ? 'Active' : 'Inactive'}
                                    </Badge>
                                </div>
                            )}
                        />
                    </FormItem>
                </div>
                
                {/* MFA Section */}
                <div className="border-t pt-6 mt-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h5 className="mb-2">Multi-Factor Authentication (MFA)</h5>
                            <p className="text-sm text-gray-600">
                                Add an extra layer of security to your account with time-based one-time passwords (TOTP).
                            </p>
                        </div>
                        <div className="hidden md:block">
                            <div className="text-right text-xs text-gray-500">
                                <p className="mb-1"><strong>Popular Apps:</strong></p>
                                <div className="flex flex-col gap-1">
                                    <span>📱 Google Authenticator</span>
                                    <span>🔐 Microsoft Authenticator</span>
                                    <span>🛡️ Authy</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Enhanced MFA Status Card */}
                    {userProfile && (
                        <div className={`mb-6 p-4 rounded-lg border-2 transition-all duration-200 ${
                            userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret)
                                ? 'border-green-200 bg-green-50'
                                : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                ? 'border-yellow-200 bg-yellow-50'
                                : 'border-gray-200 bg-gray-50'
                        }`}>
                            <div className="flex items-start gap-3">
                                <div className={`w-4 h-4 rounded-full flex-shrink-0 mt-0.5 ${
                                    userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret) 
                                        ? 'bg-green-500' 
                                        : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                        ? 'bg-yellow-500'
                                        : 'bg-gray-400'
                                }`} />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className={`font-semibold ${
                                            userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret)
                                                ? 'text-green-800'
                                                : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                                ? 'text-yellow-800'
                                                : 'text-gray-700'
                                        }`}>
                                            {userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret) 
                                                ? '🔒 MFA is Active'
                                                : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                                ? '⚠️ MFA Setup Required'
                                                : '🔓 MFA is Disabled'
                                            }
                                        </span>
                                        {userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret) && (
                                            <Badge className="bg-green-100 text-green-800 text-xs">
                                                Protected
                                            </Badge>
                                        )}
                                    </div>
                                    <p className={`text-sm ${
                                        userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret)
                                            ? 'text-green-700'
                                            : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                            ? 'text-yellow-700'
                                            : 'text-gray-600'
                                    }`}>
                                        {userProfile.mfaEnabled && isMfaSecretConfigured(userProfile.mfaSecret) 
                                            ? 'Your account is protected with two-factor authentication. You\'ll need your authenticator app to sign in.'
                                            : userProfile.mfaEnabled && !isMfaSecretConfigured(userProfile.mfaSecret)
                                            ? 'Complete your MFA setup by scanning the QR code with your authenticator app.'
                                            : 'Enable MFA to add an extra layer of security to your account with TOTP codes from your authenticator app.'
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                    
                    <div className="grid md:grid-cols-2 gap-6">
                        <FormItem
                            label="Enable MFA"
                            invalid={Boolean(errors.mfaEnabled)}
                            errorMessage={errors.mfaEnabled?.message}
                        >
                            <Controller
                                name="mfaEnabled"
                                control={control}
                                render={({ field }) => (
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between p-3 rounded-lg border bg-white">
                                            <div className="flex items-center gap-3">
                                                <Switcher
                                                    checked={field.value}
                                                    onChange={(checked) => {
                                                        field.onChange(checked)
                                                        
                                                        // Auto-enable mfaRegenerate if enabling MFA for the first time without secret
                                                        if (checked && userProfile && !isMfaSecretConfigured(userProfile.mfaSecret)) {
                                                            const currentValues = control._formValues
                                                            reset({
                                                                ...currentValues,
                                                                mfaEnabled: checked,
                                                                mfaRegenerate: true
                                                            })
                                                        }
                                                        
                                                        // Clear QR code when MFA is disabled
                                                        if (!checked) {
                                                            setQrCodeDataUrl('')
                                                        }
                                                    }}
                                                />
                                                <div>
                                                    <span className="font-medium text-sm">
                                                        {field.value ? 'MFA Enabled' : 'MFA Disabled'}
                                                    </span>
                                                    <p className="text-xs text-gray-500 mt-0.5">
                                                        {field.value 
                                                            ? 'Requires authenticator app codes to sign in' 
                                                            : 'Enable for enhanced account security'
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            />
                        </FormItem>
                        <FormItem
                            label="Regenerate MFA Secret"
                            invalid={Boolean(errors.mfaRegenerate)}
                            errorMessage={errors.mfaRegenerate?.message}
                        >
                            <Controller
                                name="mfaRegenerate"
                                control={control}
                                render={({ field }) => (
                                    <div className="space-y-3">
                                        <div className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 ${
                                            field.value ? 'bg-blue-50 border-blue-200' : 'bg-white'
                                        }`}>
                                            <div className="flex items-center gap-3">
                                                <Switcher
                                                    checked={field.value}
                                                    onChange={(checked) => field.onChange(checked)}
                                                />
                                                <div>
                                                    <span className="font-medium text-sm">
                                                        {field.value ? 'Will Generate New QR Code' : 'Keep Current Setup'}
                                                    </span>
                                                    <p className="text-xs text-gray-500 mt-0.5">
                                                        {field.value 
                                                            ? 'A new QR code will be generated for setup' 
                                                            : 'Use existing authenticator configuration'
                                                        }
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Enhanced helper text */}
                                        {userProfile?.mfaEnabled && !isMfaSecretConfigured(userProfile?.mfaSecret) && !field.value && (
                                            <div className="flex items-start gap-2 p-2 rounded bg-amber-50 border border-amber-200">
                                                <div className="w-4 h-4 rounded-full bg-amber-500 flex-shrink-0 mt-0.5 text-white flex items-center justify-center text-xs">!</div>
                                                <p className="text-xs text-amber-700">
                                                    <strong>Required:</strong> Enable this to complete your initial MFA setup
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            />
                        </FormItem>
                    </div>
                    
                    {/* Enhanced QR Code Section */}
                    {qrCodeDataUrl ? (
                        <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                            <div className="text-center mb-4">
                                <h6 className="text-lg font-semibold text-blue-900 mb-2">📱 Set Up Your Authenticator App</h6>
                                <p className="text-sm text-blue-700">
                                    Scan the QR code below with your authenticator app to complete MFA setup
                                </p>
                            </div>
                            
                            <div className="flex flex-col lg:flex-row items-start gap-6">
                                {/* QR Code */}
                                <div className="flex-shrink-0 mx-auto lg:mx-0">
                                    <div className="bg-white p-4 rounded-xl shadow-sm border-2 border-blue-200">
                                        <img 
                                            src={qrCodeDataUrl} 
                                            alt="MFA QR Code" 
                                            className="w-48 h-48"
                                        />
                                    </div>
                                </div>
                                
                                {/* Instructions */}
                                <div className="flex-1 text-sm text-blue-800">
                                    <div className="mb-4">
                                        <h6 className="font-semibold mb-3 text-blue-900">📋 Setup Instructions:</h6>
                                        <ol className="list-decimal list-inside space-y-2 bg-white/50 p-4 rounded-lg">
                                            <li><strong>Install an authenticator app</strong> on your phone if you haven&apos;t already</li>
                                            <li><strong>Open your authenticator app</strong> (Google Authenticator, Authy, Microsoft Authenticator, etc.)</li>
                                            <li><strong>Scan the QR code</strong> using your app&apos;s camera</li>
                                            <li><strong>Enter the 6-digit code</strong> from your app when prompted during login</li>
                                        </ol>
                                    </div>
                                    
                                    <div className="p-3 bg-blue-100 rounded-lg border border-blue-200">
                                        <p className="text-xs text-blue-700">
                                            <strong>💡 Pro Tip:</strong> Save backup codes in a secure location in case you lose access to your authenticator app.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : userProfile?.mfaEnabled && !isMfaSecretConfigured(userProfile?.mfaSecret) ? (
                        <div className="mt-6 p-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200">
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-amber-500 flex-shrink-0 flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">!</span>
                                </div>
                                <div className="flex-1">
                                    <h6 className="font-semibold text-amber-900 mb-3">🔧 Complete Your MFA Setup</h6>
                                    <p className="text-sm text-amber-800 mb-4">
                                        Your MFA is enabled but not configured yet. Follow these steps to complete the setup:
                                    </p>
                                    <div className="bg-white/70 p-4 rounded-lg border border-amber-200 mb-4">
                                        <ol className="text-sm text-amber-800 list-decimal list-inside space-y-2">
                                            <li><strong>Enable &quot;Regenerate MFA Secret&quot;</strong> toggle above</li>
                                            <li><strong>Click &quot;Save Profile&quot;</strong> to generate your QR code</li>
                                            <li><strong>Scan the QR code</strong> with your authenticator app</li>
                                            <li><strong>Test your setup</strong> by logging in with MFA</li>
                                        </ol>
                                    </div>
                                    <div className="flex items-start gap-2 p-3 bg-amber-100 rounded-lg">
                                        <span className="text-amber-600 font-bold text-xs mt-0.5">⚠️</span>
                                        <p className="text-xs text-amber-700">
                                            <strong>Important:</strong> You must complete this setup to save profile changes while MFA is enabled.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : userProfile?.mfaEnabled && isMfaSecretConfigured(userProfile?.mfaSecret) ? (
                        <div className="mt-6 p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">✓</span>
                                </div>
                                <div className="flex-1">
                                    <h6 className="font-semibold text-green-900 mb-2">🔒 MFA is Active & Configured</h6>
                                    <p className="text-sm text-green-800 mb-4">
                                        Great! Your authenticator app is set up and working properly. Your account is now protected with two-factor authentication.
                                    </p>
                                    <div className="bg-white/70 p-4 rounded-lg border border-green-200">
                                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <h6 className="font-medium text-green-900 mb-2">🛡️ Security Benefits:</h6>
                                                <ul className="text-green-700 space-y-1 text-xs">
                                                    <li>• Enhanced account security</li>
                                                    <li>• Protection against password breaches</li>
                                                    <li>• Reduced risk of unauthorized access</li>
                                                </ul>
                                            </div>
                                            <div>
                                                <h6 className="font-medium text-green-900 mb-2">🔄 Need to Reset?</h6>
                                                <p className="text-green-700 text-xs mb-2">
                                                    Enable &quot;Regenerate MFA Secret&quot; to create a new QR code if needed.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-6 p-6 bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl border border-gray-200">
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                                    <span className="text-2xl">🔓</span>
                                </div>
                                <h6 className="font-semibold text-gray-900 mb-2">Enable MFA for Better Security</h6>
                                <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">
                                    Multi-factor authentication adds an extra layer of security to your account using time-based codes from your phone.
                                </p>
                                <div className="text-xs text-gray-500">
                                    <p>Toggle &quot;Enable MFA&quot; above to get started</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                
                <div className="flex justify-end mt-6">
                    <Button
                        variant="solid"
                        type="submit"
                        loading={isSubmitting || updateProfileMutation.isPending}
                        className={`transition-all duration-200 ${
                            userProfile?.mfaEnabled && !isMfaSecretConfigured(userProfile?.mfaSecret) && !control._formValues.mfaRegenerate
                                ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                                : ''
                        }`}
                        disabled={userProfile?.mfaEnabled && !isMfaSecretConfigured(userProfile?.mfaSecret) && !control._formValues.mfaRegenerate}
                    >
                        {userProfile?.mfaEnabled && !isMfaSecretConfigured(userProfile?.mfaSecret) && !control._formValues.mfaRegenerate
                            ? '⚠️ Enable MFA Regeneration First'
                            : isSubmitting || updateProfileMutation.isPending
                            ? 'Saving Profile...'
                            : '💾 Save Profile'
                        }
                    </Button>
                </div>
            </Form>
        </>
    )
}

export default SettingsProfile
