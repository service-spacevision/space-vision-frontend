'use client'

import { useEffect } from 'react'
import Button from '@/components/ui/Button'
import Upload from '@/components/ui/Upload'
import Input from '@/components/ui/Input'
import Avatar from '@/components/ui/Avatar'
import Select from '@/components/ui/Select'
import Badge from '@/components/ui/Badge'
import { Form, FormItem } from '@/components/ui/Form'
import { useUserProfile, useUpdateUserProfile } from '@/hooks/api/useUserProfile'
import { useUserRoles } from '@/app/(protected-pages)/platform/access-control/group-permissions/_api/useRoles'
import { useAuthStore } from '@/store/authStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { HiOutlineUser } from 'react-icons/hi'
import { TbPlus } from 'react-icons/tb'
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
}

const validationSchema: ZodType<ProfileSchema> = z.object({
    fullName: z.string().min(1, { message: 'Full name required' }),
    username: z.string().min(1, { message: 'Username required' }),
    profilePicture: z.string().optional(),
    bio: z.string().optional(),
    isActive: z.boolean(),
    roleId: z.number().nullable(),
})

const SettingsProfile = () => {
    const { data: userProfile } = useUserProfile()
    const updateProfileMutation = useUpdateUserProfile()
    const { data: rolesData, isLoading: rolesLoading } = useUserRoles()
    const { setUser, user } = useAuthStore()
    console.log({user});
    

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
            })
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [userProfile])

    const onSubmit = async (values: ProfileSchema) => {
        try {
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
                <div className="flex justify-end">
                    <Button
                        variant="solid"
                        type="submit"
                        loading={isSubmitting || updateProfileMutation.isPending}
                    >
                        Save Profile
                    </Button>
                </div>
            </Form>
        </>
    )
}

export default SettingsProfile
