'use client'

import { useState } from 'react'
import { Dialog, Button, Input, FormItem, FormContainer } from '@/components/ui'
import { useAdminPanelStore } from '../_store'

const ChangePasswordModal = () => {
    const { 
        isChangePasswordModalOpen, 
        closeChangePasswordModal, 
        selectedUser, 
        changePassword, 
        isLoading 
    } = useAdminPanelStore()
    
    const [formData, setFormData] = useState({
        newPassword: '',
        confirmPassword: '',
    })
    const [errors, setErrors] = useState<Record<string, string>>({})

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.newPassword) {
            newErrors.newPassword = 'New password is required'
        } else if (formData.newPassword.length < 6) {
            newErrors.newPassword = 'Password must be at least 6 characters'
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm the password'
        } else if (formData.newPassword !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!selectedUser) {
            return
        }

        if (!validateForm()) {
            return
        }

        await changePassword({
            userId: selectedUser.id,
            newPassword: formData.newPassword
        })
        
        // Reset form
        setFormData({
            newPassword: '',
            confirmPassword: '',
        })
        setErrors({})
    }

    const handleInputChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleClose = () => {
        setFormData({
            newPassword: '',
            confirmPassword: '',
        })
        setErrors({})
        closeChangePasswordModal()
    }

    if (!selectedUser) return null

    return (
        <Dialog
            isOpen={isChangePasswordModalOpen}
            onClose={handleClose}
            width={450}
        >
            <div className="p-6">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Change Password
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Set a new password for <span className="font-medium">{selectedUser.email}</span>
                    </p>
                </div>

                <FormContainer>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <FormItem
                            label="New Password"
                            invalid={!!errors.newPassword}
                            errorMessage={errors.newPassword}
                        >
                            <Input
                                type="password"
                                placeholder="Enter new password (min 6 characters)"
                                value={formData.newPassword}
                                onChange={(e) => handleInputChange('newPassword', e.target.value)}
                                disabled={isLoading}
                            />
                        </FormItem>

                        <FormItem
                            label="Confirm Password"
                            invalid={!!errors.confirmPassword}
                            errorMessage={errors.confirmPassword}
                        >
                            <Input
                                type="password"
                                placeholder="Confirm new password"
                                value={formData.confirmPassword}
                                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                disabled={isLoading}
                            />
                        </FormItem>

                        <div className="flex justify-end space-x-3 pt-4">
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
                                Change Password
                            </Button>
                        </div>
                    </form>
                </FormContainer>
            </div>
        </Dialog>
    )
}

export default ChangePasswordModal
