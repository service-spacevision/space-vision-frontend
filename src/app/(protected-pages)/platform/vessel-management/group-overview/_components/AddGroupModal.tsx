'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import { HiOutlinePlus } from 'react-icons/hi'
import type { AddGroupFormData } from '../types'

interface AddGroupModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: AddGroupFormData) => void
    loading?: boolean
}

export default function AddGroupModal({
    isOpen,
    onClose,
    onSubmit,
    loading = false
}: AddGroupModalProps) {
    const [formData, setFormData] = useState<AddGroupFormData>({
        name: '',
        description: '',
        manager: '',
        location: ''
    })

    const [errors, setErrors] = useState<Partial<AddGroupFormData>>({})

    const handleInputChange = (field: keyof AddGroupFormData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Partial<AddGroupFormData> = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Group name is required'
        } else if (formData.name.length < 2) {
            newErrors.name = 'Group name must be at least 2 characters'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            const trimmedData = {
                name: formData.name.trim(),
                description: formData.description?.trim() || undefined,
                manager: formData.manager?.trim() || undefined,
                location: formData.location?.trim() || undefined,
            }
            onSubmit(trimmedData)
            // Reset form on successful submission
            setFormData({
                name: '',
                description: '',
                manager: '',
                location: ''
            })
            setErrors({})
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setFormData({
            name: '',
            description: '',
            manager: '',
            location: ''
        })
        setErrors({})
        onClose()
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={600}
            closable={!loading}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <HiOutlinePlus className="text-primary text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Create New Group
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new vessel group to organize your fleet
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Group Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Group Name *
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter group name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            invalid={!!errors.name}
                            disabled={loading}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Description
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter group description (optional)"
                            value={formData.description || ''}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            disabled={loading}
                            textArea
                            rows={3}
                        />
                    </div>

                    {/* Manager */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Manager
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter manager name (optional)"
                            value={formData.manager || ''}
                            onChange={(e) => handleInputChange('manager', e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Location
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter location (optional)"
                            value={formData.location || ''}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                            disabled={loading}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <Button
                            type="button"
                            variant="plain"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="solid"
                            loading={loading}
                            disabled={loading}
                        >
                            {loading ? 'Creating Group...' : 'Create Group'}
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}
