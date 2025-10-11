'use client'

import { useState, useEffect } from 'react'
import { Dialog } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Form, FormItem } from '@/components/ui/Form'
import { Select } from '@/components/ui/Select'
import { Switcher } from '@/components/ui/Switcher'
import { Notification, toast } from '@/components/ui'
import { HiOutlineUser, HiOutlineX } from 'react-icons/hi'
import { useUpdateUser } from '../_api/useUsers'
import type { User } from '../_services/usersService'
import type { UpdateUserRequest } from '../_services/usersService'
import { useUserRoles } from '@/app/(protected-pages)/platform/access-control/group-permissions/_api/useRoles'

interface EditUserModalProps {
    isOpen: boolean
    onClose: () => void
    user: User | null
    onSuccess?: () => void
}

type SelectOption = {
    value: number
    label: string
    description?: string
}

interface FormData {
    fullName: string
    username: string
    profilePicture: string
    bio: string
    preferences: Record<string, unknown>
    isActive: boolean
    roleId: number | undefined
    password: string
    mfaEnabled: boolean
    mfaRegenerate: boolean
}

export default function EditUserModal({ isOpen, onClose, user, onSuccess }: EditUserModalProps) {
    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        username: '',
        profilePicture: '',
        bio: '',
        preferences: {},
        isActive: true,
        roleId: 1,
        password: '',
        mfaEnabled: false,
        mfaRegenerate: false
    })
    const { data: rolesData, isLoading: rolesLoading } = useUserRoles()
    const [isLoading, setIsLoading] = useState(false)
    const updateUserMutation = useUpdateUser()

    // Reset form when user changes or modal opens
    useEffect(() => {
        if (user && isOpen) {
            setFormData({
                fullName: user.fullName || '',
                username: user.username || '',
                profilePicture: user.profilePicture || '',
                bio: user.bio || '',
                preferences: user.preferences || {},
                isActive: user.isActive,
                roleId: user.roleId,
                password: '',
                mfaEnabled: user.mfaEnabled || false,
                mfaRegenerate: user?.mfaRegenerate || false
            })
        }
    }, [user, isOpen])

    const roleOptions: SelectOption[] = rolesData?.data?.map(role => ({
        value: role.id,
        label: role.name,
        description: role.description || `${role.name} role`
    })) || []

    const handleInputChange = (field: keyof FormData, value: string | boolean | number | undefined | Record<string, unknown>) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!user) return

        setIsLoading(true)
        
        try {
            // Only include fields that have values (non-empty strings, non-empty objects, or boolean/number values)
            const payload: UpdateUserRequest = {}
            
            if (formData.fullName.trim()) payload.fullName = formData.fullName.trim()
            if (formData.username.trim()) payload.username = formData.username.trim()
            if (formData.profilePicture.trim()) payload.profilePicture = formData.profilePicture.trim()
            if (formData.bio.trim()) payload.bio = formData.bio.trim()
            if (Object.keys(formData.preferences).length > 0) payload.preferences = formData.preferences
            if (formData.password.trim()) payload.password = formData.password.trim()
            
            // Always include these as they have meaningful values
            payload.isActive = formData.isActive
            payload.roleId = formData.roleId ?? undefined
            payload.mfaEnabled = formData.mfaEnabled
            payload.mfaRegenerate = formData.mfaRegenerate

            await updateUserMutation.mutateAsync({
                userId: user.id,
                data: payload
            })

            toast.push(
                <Notification title="Success" type="success">
                    User updated successfully
                </Notification>
            )

            onSuccess?.()
            onClose()
        } catch (error) {
            console.error('Error updating user:', error)
            toast.push(
                <Notification title="Error" type="danger">
                    {error instanceof Error ? error.message : 'Failed to update user'}
                </Notification>
            )
        } finally {
            setIsLoading(false)
        }
    }

    const handleClose = () => {
        if (!isLoading) {
            onClose()
        }
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={800}
            contentClassName="p-0 overflow-hidden"
        >
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                            <HiOutlineUser className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                Edit User
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Update user information and settings
                            </p>
                        </div>
                    </div>
                    <Button
                        variant="plain"
                        size="sm"
                        icon={<HiOutlineX />}
                        onClick={handleClose}
                        disabled={isLoading}
                    />
                </div>
            </div>

            <div className="p-6">
                <Form onSubmit={handleSubmit}>
                    <div className="flex gap-6">
                        {/* Left Column - Basic Information */}
                        <div className="flex-1 space-y-4">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Basic Information
                            </h4>
                            
                            <FormItem label="Full Name">
                                <Input
                                    type="text"
                                    value={formData.fullName}
                                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                                    placeholder="Enter full name"
                                    disabled={isLoading}
                                />
                            </FormItem>

                            <FormItem label="Username">
                                <Input
                                    type="text"
                                    value={formData.username}
                                    onChange={(e) => handleInputChange('username', e.target.value)}
                                    placeholder="Enter username"
                                    disabled={isLoading}
                                />
                            </FormItem>

                            <FormItem label="Profile Picture URL">
                                <Input
                                    type="url"
                                    value={formData.profilePicture}
                                    onChange={(e) => handleInputChange('profilePicture', e.target.value)}
                                    placeholder="Enter profile picture URL"
                                    disabled={isLoading}
                                />
                            </FormItem>

                            <FormItem label="Bio">
                                <Input
                                    textArea
                                    value={formData.bio}
                                    onChange={(e) => handleInputChange('bio', e.target.value)}
                                    placeholder="Enter user bio"
                                    disabled={isLoading}
                                    rows={3}
                                />
                            </FormItem>
                        </div>

                        {/* Right Column - Account Settings */}
                        <div className="flex-1 space-y-4">
                            <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-4">
                                Account Settings
                            </h4>
                            
                            <FormItem label="Role">
                                
                                <Select
                                    placeholder="Select user role"
                                    value={roleOptions.find(opt => opt.value === formData.roleId) || null}
                                    onChange={(option) => handleInputChange('roleId', option?.value || roleOptions[0]?.value || undefined)}
                                    options={roleOptions}
                                    isDisabled={updateUserMutation.isPending || rolesLoading}
                                    isLoading={rolesLoading}
                                />
                            </FormItem>

                            <FormItem label="Status">
                                <div className="flex items-center gap-3 mt-2">
                                    <Switcher
                                        checked={formData.isActive}
                                        onChange={(checked) => handleInputChange('isActive', checked)}
                                        disabled={isLoading}
                                    />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {formData.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </FormItem>

                            <FormItem label="New Password (leave empty to keep current)">
                                <Input
                                    type="password"
                                    value={formData.password}
                                    onChange={(e) => handleInputChange('password', e.target.value)}
                                    placeholder="Enter new password"
                                    disabled={isLoading}
                                />
                            </FormItem>

                            <FormItem label="Multi-Factor Authentication">
                                <div className="flex items-center gap-3 mt-2">
                                    <Switcher
                                        checked={formData.mfaEnabled}
                                        onChange={(checked) => handleInputChange('mfaEnabled', checked)}
                                        disabled={isLoading}
                                    />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {formData.mfaEnabled ? 'Enabled' : 'Disabled'}
                                    </span>
                                </div>
                            </FormItem>

                            <FormItem label="Regenerate MFA Secret">
                                <div className="flex items-center gap-3 mt-2">
                                    <Switcher
                                        checked={formData.mfaRegenerate}
                                        onChange={(checked) => handleInputChange('mfaRegenerate', checked)}
                                        disabled={isLoading}
                                    />
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {formData.mfaRegenerate ? 'Will regenerate MFA secret' : 'Keep current MFA secret'}
                                    </span>
                                </div>
                            </FormItem>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <Button
                            type="button"
                            variant="plain"
                            onClick={handleClose}
                            disabled={isLoading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="solid"
                            loading={isLoading}
                            className="bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter"
                        >
                            {isLoading ? 'Updating...' : 'Update User'}
                        </Button>
                    </div>
                </Form>
            </div>
        </Dialog>
    )
}