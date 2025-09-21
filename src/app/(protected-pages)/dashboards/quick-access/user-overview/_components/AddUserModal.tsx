'use client'

import { useState } from 'react'
import { Dialog, Button, Input, Select, toast, Notification } from '@/components/ui'
import { useAdminPanelStore } from '../_store'
import { useCreateUser } from '../_api/useUsers'

import { useOrganizations } from '../_api/useOrganizations'
import { HiMail, HiLockClosed, HiUserCircle, HiUser, HiIdentification, HiEyeOff, HiEye } from 'react-icons/hi'
import type { CreateUserRequest } from '../types'
import { useUserRoles } from '@/app/(protected-pages)/platform/access-control/group-permissions/_api/useRoles'

type SelectOption = {
    value: number
    label: string
    description?: string
}

const AddUserModal = () => {
    const [showPassword, setShowPassword] = useState(false)
    const { isAddModalOpen, closeAddModal } = useAdminPanelStore()
    const createUserMutation = useCreateUser()
    const { data: rolesData, isLoading: rolesLoading } = useUserRoles()
    const { data: organizationsData, isLoading: organizationsLoading } = useOrganizations()
    
    const [formData, setFormData] = useState<CreateUserRequest>({
        email: '',
        password: '',
        fullName: '',
        username: '',
        roleId: 0,
        organizationId: 0,
    })
    
    const [errors, setErrors] = useState<Record<string, string>>({})

    // Auto-generate username from full name
    // useEffect(() => {
    //     if (formData.fullName && !formData.username) {
    //         const generatedUsername = formData.fullName
    //             .toLowerCase()
    //             .replace(/\s+/g, '.')
    //             .replace(/[^a-z0-9.]/g, '')
    //         setFormData(prev => ({ ...prev, username: generatedUsername }))
    //     }
    // }, [formData.fullName, formData.username])

    const roleOptions: SelectOption[] = rolesData?.data?.map(role => ({
        value: role.id,
        label: role.name,
        description: role.description || `${role.name} role`
    })) || []

    const organizationOptions: SelectOption[] = organizationsData?.data?.map(org => ({
        value: org.id,
        label: org.name,
        description: org.description || `Organization: ${org.name}`
    })) || []

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        if (!formData.fullName) {
            newErrors.fullName = 'Full name is required'
        }

        if (!formData.username) {
            newErrors.username = 'Username is required'
        }

        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters'
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain uppercase, lowercase, number'
        }

        if (!formData.roleId || formData.roleId === 0) {
            newErrors.roleId = 'Role is required'
        }

        if (!formData.organizationId || formData.organizationId === 0) {
            newErrors.organizationId = 'Organization is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        try {
            await createUserMutation.mutateAsync(formData)
            
            // Show success toast
            toast.push(
                <Notification
                    type="success"
                    title="User Created Successfully"
                    closable
                    duration={4000}
                >
                    {formData.fullName} has been added to the system
                </Notification>
            )
            
            // Reset form and close modal
            setFormData({
                email: '',
                password: '',
                fullName: '',
                username: '',
                roleId: 0,
                organizationId: 0,
            })
            setErrors({})
            closeAddModal()
        } catch (error) {
            console.error('Failed to create user:', error)
            
            // Show error toast
            toast.push(
                <Notification
                    type="danger"
                    title="Failed to Create User"
                    closable
                    duration={5000}
                >
                    {error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.'}
                </Notification>
            )
        }
    }

    const handleInputChange = (field: keyof CreateUserRequest, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleRoleChange = (option: SelectOption | null) => {
        const value = option?.value || 0
        handleInputChange('roleId', value)
    }

    const handleOrganizationChange = (option: SelectOption | null) => {
        const value = option?.value || 0
        handleInputChange('organizationId', value)
    }

    const handleClose = () => {
        setFormData({
            email: '',
            password: '',
            fullName: '',
            username: '',
            roleId: 0,
            organizationId: 0,
        })
        setErrors({})
        closeAddModal()
    }

    const generatePassword = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
        let password = ''
        for (let i = 0; i < 12; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        handleInputChange('password', password)
    }

    return (
        <Dialog
            isOpen={isAddModalOpen}
            onRequestClose={handleClose}
            width={600}
            closable={!createUserMutation.isPending}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <HiUserCircle className="text-primary text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Add New User
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Create a new user account with role and organization assignment
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Full Name *
                            </label>
                            <div className="relative">
                                <HiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <Input
                                    type="text"
                                    placeholder="Enter full name"
                                    value={formData.fullName}
                                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                                    disabled={createUserMutation.isPending}
                                    className="pl-10"
                                    invalid={!!errors.fullName}
                                />
                            </div>
                            {errors.fullName && (
                                <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Username *
                            </label>
                            <div className="relative">
                                <HiIdentification className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <Input
                                    type="text"
                                    placeholder="Enter username"
                                    value={formData.username}
                                    onChange={(e) => handleInputChange('username', e.target.value)}
                                    disabled={createUserMutation.isPending}
                                    className="pl-10"
                                    invalid={!!errors.username}
                                />
                            </div>
                            {errors.username && (
                                <p className="text-red-500 text-xs mt-1">{errors.username}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Email Address *
                        </label>
                        <div className="relative">
                            <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <Input
                                type="email"
                                placeholder="Enter email address"
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                                disabled={createUserMutation.isPending}
                                className="pl-10"
                                invalid={!!errors.email}
                            />
                        </div>
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Password *
                        </label>
                        <div className="relative">
                            <HiLockClosed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter password (min 8 characters)"
                                value={formData.password}
                                onChange={(e) => handleInputChange('password', e.target.value)}
                                disabled={createUserMutation.isPending}
                                className="pl-10 pr-32"
                                invalid={!!errors.password}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-20 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <HiEyeOff className="h-5 w-5" /> : <HiEye className="h-5 w-5" />}
                            </button>
                            <Button
                                type="button"
                                variant="plain"
                                size="sm"
                                onClick={generatePassword}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs"
                            >
                                Generate
                            </Button>
                        </div>
                        {errors.password ? (
                            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                        ) : (
                            <p className="text-xs text-gray-500 mt-1">
                                Password must contain uppercase, lowercase, and number
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Role *
                            </label>
                            <Select
                                placeholder="Select user role"
                                value={roleOptions.find(opt => opt.value === formData.roleId) || null}
                                onChange={handleRoleChange}
                                options={roleOptions}
                                isDisabled={createUserMutation.isPending || rolesLoading}
                                isLoading={rolesLoading}
                            />
                            {errors.roleId && (
                                <p className="text-red-500 text-xs mt-1">{errors.roleId}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Organization *
                            </label>
                            <Select
                                placeholder="Select organization"
                                value={organizationOptions.find(opt => opt.value === formData.organizationId) || null}
                                onChange={handleOrganizationChange}
                                options={organizationOptions}
                                isDisabled={createUserMutation.isPending || organizationsLoading}
                                isLoading={organizationsLoading}
                            />
                            {errors.organizationId && (
                                <p className="text-red-500 text-xs mt-1">{errors.organizationId}</p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <Button
                            type="button"
                            variant="plain"
                            onClick={handleClose}
                            disabled={createUserMutation.isPending}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="solid"
                            loading={createUserMutation.isPending}
                            disabled={createUserMutation.isPending}
                        >
                            {createUserMutation.isPending ? 'Creating User...' : 'Create User'}
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}

export default AddUserModal
