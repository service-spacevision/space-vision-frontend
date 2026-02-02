'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { FormItem, FormContainer } from '@/components/ui/Form'
import { motion } from 'framer-motion'
import { HiOutlineUserAdd, HiOutlineArrowLeft } from 'react-icons/hi'
import { useCreateRole } from '../_api/useRoles'
import { useRoleManagementStore } from '../_store/roleManagementStore'
import PermissionsMultiSelect from './PermissionsMultiSelect'
import VesselGroupsMultiSelect from './VesselGroupsMultiSelect'
import type { CreateRoleRequest } from '../types'

const RoleForm = () => {
    const router = useRouter()
    const createRoleMutation = useCreateRole()
    
    const {
        formData,
        selectedPermissions,
        selectedVesselGroups,
        setFormData,
        setSelectedPermissions,
        setSelectedVesselGroups,
        resetForm,
        error,
        setError
    } = useRoleManagementStore()

    const [formErrors, setFormErrors] = useState<Record<string, string>>({})
    const [hasSubmitted, setHasSubmitted] = useState(false)

    useEffect(() => {
        // Reset form when component mounts
        resetForm()
        setHasSubmitted(false)
        setFormErrors({})
    }, [resetForm])

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {}

        if (!formData.name.trim()) {
            errors.name = 'Role name is required'
        }

        if (!formData.displayName.trim()) {
            errors.displayName = 'Display name is required'
        }

        if (!formData.description.trim()) {
            errors.description = 'Description is required'
        }

        // if (!formData.organizationId.trim()) {
        //     errors.organizationId = 'Organization ID is required'
        // }

        if (selectedPermissions.length === 0) {
            errors.permissions = 'At least one permission must be selected'
        }

        if (selectedVesselGroups.length === 0) {
            errors.vesselGroups = 'At least one vessel group must be selected'
        }

        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setHasSubmitted(true)

        if (!validateForm()) {
            return
        }

        const roleData: CreateRoleRequest = {
            name: formData.name.trim(),
            displayName: formData.displayName.trim(),
            description: formData.description.trim(),
            // organizationId: formData.organizationId.trim(),
            permissions: selectedPermissions.map(id => id),
            permittedVesselGroups: selectedVesselGroups,
        }

        try {
            await createRoleMutation.mutateAsync(roleData)
            resetForm()
            setHasSubmitted(false)
            setFormErrors({})
            router.push('/platform/user-management/role-management')
        } catch (error) {
            console.error('Failed to create role:', error)
        }
    }

    const handleBack = () => {
        resetForm()
        setHasSubmitted(false)
        setFormErrors({})
        router.push('/platform/user-management/role-management')
    }

    const handleInputChange = (field: keyof typeof formData, value: string) => {
        setFormData({ [field]: value })
        
        // Clear field error when user starts typing
        if (formErrors[field]) {
            setFormErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handlePermissionsChange = (permissions: number[]) => {
        setSelectedPermissions(permissions)
        console.log({permissions});
        
        // Clear validation error when permissions are selected
        if (hasSubmitted && formErrors.permissions) {
            setFormErrors(prev => ({ ...prev, permissions: '' }))
        }
    }

    const handleVesselGroupsChange = (vesselGroups: number[]) => {
        setSelectedVesselGroups(vesselGroups)
        // Clear validation error when vessel groups are selected
        if (hasSubmitted && formErrors.vesselGroups) {
            setFormErrors(prev => ({ ...prev, vesselGroups: '' }))
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                    <HiOutlineUserAdd className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Create New Role
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Define a new role with specific permissions and vessel group access
                </p>
            </div>

            {/* Back Button */}
            <div className="flex items-center">
                <Button
                    variant="plain"
                    onClick={handleBack}
                    icon={<HiOutlineArrowLeft />}
                    className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                >
                    Back to Roles
                </Button>
            </div>

            {/* Form */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <Card className="overflow-hidden bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-xl">
                    {/* Header Section */}
                    <div className="bg-gradient-to-r from-blue-base to-blue-medium px-8 py-6 rounded-2xl">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                                <HiOutlineUserAdd className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white mb-1">
                                    Role Configuration
                                </h2>
                                <p className="text-white/90 text-sm">
                                    Configure role details, permissions, and access controls
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8">
                        <FormContainer>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Basic Information */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <FormItem
                                        label="Role Name"
                                        invalid={!!formErrors.name}
                                        errorMessage={formErrors.name}
                                    >
                                        <Input
                                            type="text"
                                            placeholder="e.g., vessel_operator"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            autoComplete="off"
                                        />
                                    </FormItem>

                                    <FormItem
                                        label="Display Name"
                                        invalid={!!formErrors.displayName}
                                        errorMessage={formErrors.displayName}
                                    >
                                        <Input
                                            type="text"
                                            placeholder="e.g., Vessel Operator"
                                            value={formData.displayName}
                                            onChange={(e) => handleInputChange('displayName', e.target.value)}
                                            autoComplete="off"
                                        />
                                    </FormItem>
                                </div>

                                <FormItem
                                    label="Description"
                                    invalid={!!formErrors.description}
                                    errorMessage={formErrors.description}
                                >
                                    <textarea
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        rows={3}
                                        placeholder="Describe what this role is for and what responsibilities it includes..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                    />
                                </FormItem>

                                {/* <FormItem
                                    label="Organization ID"
                                    invalid={!!formErrors.organizationId}
                                    errorMessage={formErrors.organizationId}
                                >
                                    <Input
                                        type="text"
                                        placeholder="Enter organization identifier"
                                        value={formData.organizationId}
                                        onChange={(e) => handleInputChange('organizationId', e.target.value)}
                                        autoComplete="off"
                                    />
                                </FormItem> */}

                                {/* Permissions Selection */}
                                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                                        Access Configuration
                                    </h3>
                                    
                                    <div className="space-y-6">
                                        <div>
                                            <PermissionsMultiSelect
                                                selectedPermissions={selectedPermissions}
                                                onPermissionsChange={handlePermissionsChange}
                                            />
                                            {hasSubmitted && formErrors.permissions && (
                                                <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                                                    {formErrors.permissions}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <VesselGroupsMultiSelect
                                                selectedVesselGroups={selectedVesselGroups}
                                                onVesselGroupsChange={handleVesselGroupsChange}
                                            />
                                            {hasSubmitted && formErrors.vesselGroups && (
                                                <p className="text-red-600 dark:text-red-400 text-sm mt-1">
                                                    {formErrors.vesselGroups}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Error Display */}
                                {error && (
                                    <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
                                        <p className="text-red-700 dark:text-red-400 text-sm">
                                            {error}
                                        </p>
                                    </div>
                                )}

                                {/* Form Actions */}
                                <div className="flex items-center justify-end gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                                    <Button
                                        type="button"
                                        variant="plain"
                                        onClick={handleBack}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="solid"
                                        loading={createRoleMutation.isPending}
                                        className="px-8 bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter text-white"
                                    >
                                        Create Role
                                    </Button>
                                </div>
                            </form>
                        </FormContainer>
                    </div>
                </Card>
            </motion.div>
        </div>
    )
}

export default RoleForm