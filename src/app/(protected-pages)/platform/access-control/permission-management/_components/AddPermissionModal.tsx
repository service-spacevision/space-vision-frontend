'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { HiOutlinePlus, HiOutlinePencil } from 'react-icons/hi'
import type { CreatePermissionRequest, UpdatePermissionRequest, Permission } from '../_services/PermissionService'

interface AddPermissionModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: CreatePermissionRequest) => void
    onUpdate?: (data: UpdatePermissionRequest) => void
    editingPermission?: Permission | null
    loading?: boolean
}

type ScopeOption = {
    value: 'own' | 'organization' | 'all'
    label: string
}

type CategoryOption = {
    value: 'navigation' | 'api' | 'component'
    label: string
}

type SectionOption = {
    value: 'admin'  | 'organization' 
    label: string
}

const scopeOptions: ScopeOption[] = [
    { value: 'own', label: 'Own - User can only access their own data' },
    { value: 'organization', label: 'Organization - User can access organization data' },
    { value: 'all', label: 'All - User can access all data' },
]

const categoryOptions: CategoryOption[] = [
    { value: 'navigation', label: 'Navigation - Menu and page access' },
    { value: 'component', label: 'Component - UI component access' },
    { value: 'api', label: 'API - Backend service access' },
]

const sectionOptions: SectionOption[] = [
    { value: 'admin', label: 'Admin - Administrative section' },
    { value: 'organization', label: 'Organization - Organization management' },

]

export default function AddPermissionModal({
    isOpen,
    onClose,
    onSubmit,
    onUpdate,
    editingPermission,
    loading = false
}: AddPermissionModalProps) {
    const isEditMode = !!editingPermission
    
    const [formData, setFormData] = useState<CreatePermissionRequest>({
        name: '',
        resource: '',
        action: '',
        scope: 'own',
        category: 'navigation',
        section: 'admin',
        description: ''
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    // Initialize form data when editing
    useEffect(() => {
        if (editingPermission && isOpen) {
            setFormData({
                name: editingPermission.name,
                resource: editingPermission.resource,
                action: editingPermission.action,
                scope: editingPermission.scope,
                category: editingPermission.category,
                section: editingPermission.section,
                description: editingPermission.description
            })
        } else if (!editingPermission && isOpen) {
            // Reset form for new permission
            setFormData({
                name: '',
                resource: '',
                action: '',
                scope: 'own',
                category: 'navigation',
                section: 'admin',
                description: ''
            })
        }
        // Clear errors when modal opens
        if (isOpen) {
            setErrors({})
        }
    }, [editingPermission, isOpen])

    const handleInputChange = (field: keyof CreatePermissionRequest, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev }
                delete newErrors[field]
                return newErrors
            })
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Permission name is required'
        } else if (formData.name.length < 3) {
            newErrors.name = 'Permission name must be at least 3 characters'
        }

        if (!formData.resource.trim()) {
            newErrors.resource = 'Resource is required'
        }

        if (!formData.action.trim()) {
            newErrors.action = 'Action is required'
        }

        if (!formData.scope) {
            newErrors.scope = 'Scope is required'
        }

        if (!formData.category) {
            newErrors.category = 'Category is required'
        }

        if (!formData.section) {
            newErrors.section = 'Section is required'
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required'
        } else if (formData.description.length < 10) {
            newErrors.description = 'Description must be at least 10 characters'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            if (isEditMode && editingPermission && onUpdate) {
                // Update existing permission
                const updateData: UpdatePermissionRequest = {
                    id: editingPermission.id,
                    ...formData
                }
                onUpdate(updateData)
            } else {
                // Create new permission
                onSubmit(formData)
            }
            
            // Reset form on successful submission (only for create mode)
            if (!isEditMode) {
                setFormData({
                    name: '',
                    resource: '',
                    action: '',
                    scope: 'own',
                    category: 'navigation',
                    section: 'admin',
                    description: ''
                })
            }
            setErrors({})
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setFormData({
            name: '',
            resource: '',
            action: '',
            scope: 'own',
            category: 'navigation',
            section: 'admin',
            description: ''
        })
        setErrors({})
        onClose()
    }

    const handleScopeChange = (option: ScopeOption | null) => {
        if (option) {
            handleInputChange('scope', option.value)
        }
    }

    const handleCategoryChange = (option: CategoryOption | null) => {
        if (option) {
            handleInputChange('category', option.value)
        }
    }

    const handleSectionChange = (option: SectionOption | null) => {
        if (option) {
            handleInputChange('section', option.value)
        }
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={700}
            closable={!loading}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        {isEditMode ? (
                            <HiOutlinePencil className="text-primary text-xl" />
                        ) : (
                            <HiOutlinePlus className="text-primary text-xl" />
                        )}
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {isEditMode ? 'Edit Permission' : 'Add New Permission'}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {isEditMode 
                                ? 'Update the permission details for access control management'
                                : 'Create a new permission for access control management'
                            }
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Permission Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Permission Name *
                        </label>
                        <Input
                            type="text"
                            placeholder="e.g., delete_vessel, view_dashboard"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            invalid={!!errors.name}
                            disabled={loading}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            Use lowercase with underscores (e.g., delete_vessel)
                        </p>
                    </div>

                    {/* Resource and Action - Two columns */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Resource *
                            </label>
                            <Input
                                type="text"
                                placeholder="e.g., vessel, user, organization"
                                value={formData.resource}
                                onChange={(e) => handleInputChange('resource', e.target.value)}
                                invalid={!!errors.resource}
                                disabled={loading}
                            />
                            {errors.resource && (
                                <p className="text-red-500 text-xs mt-1">{errors.resource}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Action *
                            </label>
                            <Input
                                type="text"
                                placeholder="e.g., create, read, update, delete"
                                value={formData.action}
                                onChange={(e) => handleInputChange('action', e.target.value)}
                                invalid={!!errors.action}
                                disabled={loading}
                            />
                            {errors.action && (
                                <p className="text-red-500 text-xs mt-1">{errors.action}</p>
                            )}
                        </div>
                    </div>

                    {/* Scope */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Scope *
                        </label>
                        <Select<ScopeOption>
                            placeholder="Select permission scope"
                            options={scopeOptions}
                            value={scopeOptions.filter(scope => scope.value === formData.scope)}
                            onChange={handleScopeChange}
                            isDisabled={loading}
                        />
                        {errors.scope && (
                            <p className="text-red-500 text-xs mt-1">{errors.scope}</p>
                        )}
                    </div>

                    {/* Category and Section - Two columns */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Category *
                            </label>
                            <Select<CategoryOption>
                                placeholder="Select category"
                                options={categoryOptions}
                                value={categoryOptions.filter(cat => cat.value === formData.category)}
                                onChange={handleCategoryChange}
                                isDisabled={loading}
                            />
                            {errors.category && (
                                <p className="text-red-500 text-xs mt-1">{errors.category}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Section *
                            </label>
                            <Select<SectionOption>
                                placeholder="Select section"
                                options={sectionOptions}
                                value={sectionOptions.filter(sec => sec.value === formData.section)}
                                onChange={handleSectionChange}
                                isDisabled={loading}
                            />
                            {errors.section && (
                                <p className="text-red-500 text-xs mt-1">{errors.section}</p>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Description *
                        </label>
                        <textarea
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-800 dark:text-gray-100 resize-none"
                            rows={3}
                            placeholder="Describe what this permission allows users to do..."
                            value={formData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                            disabled={loading}
                        />
                        {errors.description && (
                            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            Provide a clear description of what this permission controls
                        </p>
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
                            {loading 
                                ? (isEditMode ? 'Updating Permission...' : 'Adding Permission...')
                                : (isEditMode ? 'Update Permission' : 'Add Permission')
                            }
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}