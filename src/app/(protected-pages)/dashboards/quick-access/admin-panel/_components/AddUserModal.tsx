'use client'

import { useState } from 'react'
import { Dialog, Button, Input, Select, FormItem, FormContainer } from '@/components/ui'
import { useAdminPanelStore } from '../_store'
import { HiMail, HiLockClosed, HiUserCircle } from 'react-icons/hi'
import type { CreateUserRequest, UserRole } from '../types'

type SelectOption = {
    value: string
    label: string
    description?: string
}

const AddUserModal = () => {
    const { isAddModalOpen, closeAddModal, addUser, isLoading } = useAdminPanelStore()
    
    const [formData, setFormData] = useState<CreateUserRequest>({
        email: '',
        password: '',
        role: 'team',
    })
    
    const [errors, setErrors] = useState<Record<string, string>>({})

    const roleOptions: SelectOption[] = [
        { 
            value: 'admin', 
            label: 'Administrator', 
            description: 'Full access to all features and user management'
        },
        { 
            value: 'team', 
            label: 'Team Member', 
            description: 'Standard access to most features'
        },
        { 
            value: 'dmt', 
            label: 'DMT', 
            description: 'Specialized access for DMT operations'
        },
    ]

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.email) {
            newErrors.email = 'Email is required'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address'
        }

        if (!formData.password) {
            newErrors.password = 'Password is required'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
        }

        if (!formData.role) {
            newErrors.role = 'Role is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        await addUser(formData)
        
        // Reset form
        setFormData({
            email: '',
            password: '',
            role: 'team',
        })
        setErrors({})
    }

    const handleInputChange = (field: keyof CreateUserRequest, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleRoleChange = (option: SelectOption | null) => {
        const value = option?.value as UserRole || 'team'
        handleInputChange('role', value)
    }

    const handleClose = () => {
        setFormData({
            email: '',
            password: '',
            role: 'team',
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
            onClose={handleClose}
            width={550}
        >
            <div className="p-6">
                <div className="mb-6">
                    <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                            <HiUserCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                Add New User
                            </h2>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Create a new user account with email and role assignment
                            </p>
                        </div>
                    </div>
                </div>

                <FormContainer>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <FormItem
                            label="Email Address"
                            invalid={!!errors.email}
                            errorMessage={errors.email}
                        >
                            <div className="relative">
                                <HiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <Input
                                    type="email"
                                    placeholder="Enter email address"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange('email', e.target.value)}
                                    disabled={isLoading}
                                    className="pl-10"
                                />
                            </div>
                        </FormItem>

                        <FormItem
                            label="Password"
                            invalid={!!errors.password}
                            errorMessage={errors.password}
                        >
                            <div className="relative">
                                <HiLockClosed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                <Input
                                    type="password"
                                    placeholder="Enter password (min 6 characters)"
                                    value={formData.password}
                                    onChange={(e) => handleInputChange('password', e.target.value)}
                                    disabled={isLoading}
                                    className="pl-10 pr-24"
                                />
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
                            <p className="text-xs text-gray-500 mt-1">
                                Password must contain uppercase, lowercase, and number
                            </p>
                        </FormItem>

                        <FormItem
                            label="Role"
                            invalid={!!errors.role}
                            errorMessage={errors.role}
                        >
                            <Select
                                instanceId="user-role"
                                placeholder="Select user role"
                                value={roleOptions.find(opt => opt.value === formData.role) || null}
                                onChange={handleRoleChange}
                                options={roleOptions}
                                isDisabled={isLoading}
                                menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                styles={{
                                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                    menu: (base) => ({ ...base, zIndex: 9999 })
                                }}
                                formatOptionLabel={(option: SelectOption) => (
                                    <div>
                                        <div className="font-medium">{option.label}</div>
                                        <div className="text-xs text-gray-500">{option.description}</div>
                                    </div>
                                )}
                            />
                        </FormItem>

                        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-600">
                            <Button
                                type="button"
                                variant="default"
                                onClick={handleClose}
                                disabled={isLoading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="solid"
                                loading={isLoading}
                                disabled={isLoading}
                            >
                                Create User
                            </Button>
                        </div>
                    </form>
                </FormContainer>
            </div>
        </Dialog>
    )
}

export default AddUserModal
