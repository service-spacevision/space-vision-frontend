'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { FormItem, FormContainer } from '@/components/ui/Form'
import { Spinner } from '@/components/ui/Spinner'
import { motion } from 'framer-motion'
import { HiOutlineUserAdd, HiOutlineArrowLeft } from 'react-icons/hi'
import { useRole, useUpdateRole, usePermissions } from '../_api/useRoles'
import { useRoleManagementStore } from '../_store/roleManagementStore'
import PermissionsMultiSelect from './PermissionsMultiSelect'
import VesselGroupsMultiSelect from './VesselGroupsMultiSelect'
import type { UpdateRoleRequest } from '../types'

interface EditRoleFormProps {
    roleId: number
}

const EditRoleForm = ({ roleId }: EditRoleFormProps) => {
    const router = useRouter()
    const updateRoleMutation = useUpdateRole()
    const { data: role, isLoading: isLoadingRole, error: roleError } = useRole(roleId)
    const { data: permissions = [] } = usePermissions()
    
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
    const [isInitialized, setIsInitialized] = useState(false)

    // Initialize form with role data
    useEffect(() => {
        if (role && permissions.length > 0 && !isInitialized) {
            // Set form data
            setFormData({
                name: role.name,
                displayName: role.displayName,
                description: role.description,
                organizationId: '', // Not needed for editing
            })

            // Set permitted vessel groups
            setSelectedVesselGroups(role.permittedVesselGroups || [])

            // Parse and set permissions - convert string names to numeric IDs
            const permissionIds: number[] = []
            if (role.permissions) {
                try {
                    const allPermissionNames: string[] = []
                    
                    // Parse API permissions
                    if (role.permissions.api_permissions) {
                        const apiPerms = Array.isArray(role.permissions.api_permissions) 
                            ? role.permissions.api_permissions 
                            : JSON.parse(role.permissions.api_permissions || '[]')
                        if (Array.isArray(apiPerms)) {
                            allPermissionNames.push(...apiPerms)
                        }
                    }
                    
                    // Parse component permissions
                    if (role.permissions.component_permissions) {
                        const componentPerms = Array.isArray(role.permissions.component_permissions)
                            ? role.permissions.component_permissions
                            : JSON.parse(role.permissions.component_permissions || '[]')
                        if (Array.isArray(componentPerms)) {
                            allPermissionNames.push(...componentPerms)
                        }
                    }
                    
                    // Parse navigation permissions
                    if (role.permissions.navigation_permissions) {
                        const navPerms = Array.isArray(role.permissions.navigation_permissions)
                            ? role.permissions.navigation_permissions
                            : JSON.parse(role.permissions.navigation_permissions || '[]')
                        if (Array.isArray(navPerms)) {
                            allPermissionNames.push(...navPerms)
                        }
                    }
                    
                    // Convert permission names to IDs
                    allPermissionNames.forEach(permName => {
                        const matchedPermission = permissions.find(p => p.name === permName)
                        if (matchedPermission) {
                            permissionIds.push(matchedPermission.id)
                        }
                    })
                    
                    console.log('Permission names from role:', allPermissionNames)
                    console.log('Converted permission IDs:', permissionIds)
                    
                } catch (error) {
                    console.error('Error parsing permissions:', error)
                }
            }
            
            setSelectedPermissions(permissionIds)
            setIsInitialized(true)
        }
    }, [role, permissions, isInitialized, setFormData, setSelectedPermissions, setSelectedVesselGroups])

    // Reset form when component unmounts or role changes
    useEffect(() => {
        return () => {
            if (isInitialized) {
                resetForm()
                setHasSubmitted(false)
                setFormErrors({})
                setIsInitialized(false)
            }
        }
    }, [roleId, resetForm, isInitialized])

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {}

        if (!formData.displayName.trim()) {
            errors.displayName = 'Display name is required'
        }

        if (!formData.description.trim()) {
            errors.description = 'Description is required'
        }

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

        const roleData: UpdateRoleRequest = {
            displayName: formData.displayName.trim(),
            description: formData.description.trim(),
            isActive: true, // Always set as active for updates, you can modify this if needed
            permissions: selectedPermissions,
            permittedVesselGroups: selectedVesselGroups,
        }

        try {
            await updateRoleMutation.mutateAsync({ id: roleId, data: roleData })
            resetForm()
            setHasSubmitted(false)
            setFormErrors({})
            setIsInitialized(false)
            router.push('/platform/user-management/role-management')
        } catch (error) {
            console.error('Failed to update role:', error)
        }
    }

    const handleBack = () => {
        resetForm()
        setHasSubmitted(false)
        setFormErrors({})
        setIsInitialized(false)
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

    // Loading state
    if (isLoadingRole) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Spinner size="lg" />
            </div>
        )
    }

    // Error state
    if (roleError) {
        return (
            <div className="space-y-6">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-red-600 mb-2">
                        Error Loading Role
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        {roleError.message || 'Failed to load role data'}
                    </p>
                </div>
                <div className="flex justify-center">
                    <Button onClick={handleBack} variant="solid">
                        Back to Roles
                    </Button>
                </div>
            </div>
        )
    }

    // Not found state
    if (!role && !isLoadingRole) {
        return (
            <div className="space-y-6">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-600 mb-2">
                        Role Not Found
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        The role you&apos;re looking for doesn&apos;t exist or has been deleted.
                    </p>
                </div>
                <div className="flex justify-center">
                    <Button onClick={handleBack} variant="solid">
                        Back to Roles
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                    <HiOutlineUserAdd className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Edit Role
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Update role permissions and vessel group access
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
                                    Update role details, permissions, and access controls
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
                                        invalid={false}
                                    >
                                        <Input
                                            type="text"
                                            value={formData.name}
                                            disabled
                                            className="bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                                        />
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            Role name cannot be changed
                                        </p>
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
                                        loading={updateRoleMutation.isPending}
                                        className="px-8 bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter text-white"
                                    >
                                        Update Role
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

export default EditRoleForm