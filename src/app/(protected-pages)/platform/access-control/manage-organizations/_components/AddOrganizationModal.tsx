'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import { Checkbox } from '@/components/ui'
import { HiOutlineOfficeBuilding, HiX, HiSearch } from 'react-icons/hi'
import { useCreateOrganization, useUpdateOrganization } from '../_api/useOrganization'
import { useAllVesselGroups } from '../../../vessel-management/group-overview/_api/useGroup'
import type { VesselGroup } from '../../../vessel-management/group-overview/types'
import type { 
    Organization,
    UpdateOrganizationRequest
} from '../_services/organizationService'

// New interface for the updated organization request
interface OrganizationFormData {
    name: string
    description: string
    logo?: string
    permittedVesselGroups: number[]
}

interface AddOrganizationModalProps {
    organization?: Organization | null
    isOpen: boolean
    onClose: () => void
    onSuccess: () => void
    mode: 'create' | 'edit'
    loading?: boolean
}

export default function AddOrganizationModal({ 
    organization, 
    isOpen, 
    onClose, 
    onSuccess, 
    mode,
    loading = false
}: AddOrganizationModalProps) {
    const [formData, setFormData] = useState<OrganizationFormData>({
        name: organization?.name || '',
        description: organization?.description || '',
        logo: organization?.logo || '',
        permittedVesselGroups: organization?.permittedVesselGroups || [],
        // subscription_id: organization?.subscription_id || '',
        // parent_org_name: organization?.parent_org_name || '',
    })

    const [errors, setErrors] = useState<Record<string, string>>({})
    const [searchTerm, setSearchTerm] = useState('')

    // API hooks
    const createOrganizationMutation = useCreateOrganization()
    const updateOrganizationMutation = useUpdateOrganization()
    const { 
        data: vesselGroupsResponse, 
        isLoading: isLoadingVesselGroups 
    } = useAllVesselGroups()
    
    // Extract vessel groups data
    const vesselGroups: VesselGroup[] = vesselGroupsResponse?.data || []
    
    // Filter vessel groups based on search term
    const filteredVesselGroups = vesselGroups.filter(group => 
        (group.groupName || group.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Utility functions for group selection
    const handleSelectAll = () => {
        const allGroupIds = filteredVesselGroups.map(group => group.id)
        const newGroups = [...new Set([...formData.permittedVesselGroups, ...allGroupIds])]
        handleInputChange('permittedVesselGroups', newGroups)
    }

    const handleRemoveAll = () => {
        const filteredGroupIds = filteredVesselGroups.map(group => group.id)
        const newGroups = formData.permittedVesselGroups.filter(id => !filteredGroupIds.includes(id))
        handleInputChange('permittedVesselGroups', newGroups)
    }

    const handleClearAllSelections = () => {
        handleInputChange('permittedVesselGroups', [])
    }

    const handleInputChange = (field: string, value: string | number[]) => {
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
            newErrors.name = 'Organization name is required'
        } else if (formData.name.length < 2) {
            newErrors.name = 'Organization name must be at least 2 characters'
        } else if (formData.name.length > 100) {
            newErrors.name = 'Organization name must be less than 100 characters'
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required'
        } else if (formData.description.length > 500) {
            newErrors.description = 'Description must be less than 500 characters'
        }

        if (formData.logo && formData.logo.trim()) {
            try {
                new URL(formData.logo.trim())
            } catch {
                newErrors.logo = 'Please enter a valid URL for the logo'
            }
        }

        // Commented out subscription and parent org validation
        // if (!formData.subscription_id.trim()) {
        //     newErrors.subscription_id = 'Subscription ID is required'
        // }

        // if (!formData.parent_org_name.trim()) {
        //     newErrors.parent_org_name = 'Parent organization name is required'
        // } else if (formData.parent_org_name.length < 2) {
        //     newErrors.parent_org_name = 'Parent organization name must be at least 2 characters'
        // } else if (formData.parent_org_name.length > 100) {
        //     newErrors.parent_org_name = 'Parent organization name must be less than 100 characters'
        // }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            try {
                const submitData = {
                    ...formData,
                    logo: formData.logo?.trim() || undefined
                }

                if (mode === 'create') {
                    // @ts-expect-error - Type mismatch due to updated request structure
                    await createOrganizationMutation.mutateAsync(submitData)
                    console.log('Organization created successfully!')
                } else {
                    // For update, we need to use the original organization name as the identifier
                    // and the form data contains the new values
                    const updateData: UpdateOrganizationRequest = {
                        name: organization!.name, // Use original name as identifier
                        description: submitData.description,
                        logo: submitData.logo,
                        permittedVesselGroups: submitData.permittedVesselGroups
                    }
                    await updateOrganizationMutation.mutateAsync(updateData)
                    console.log('Organization updated successfully!')
                }
                
                onSuccess()
                handleClose()
            } catch (error) {
                console.error('Error submitting organization:', error)
            }
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setFormData({
            name: '',
            description: '',
            logo: '',
            permittedVesselGroups: [],
            // subscription_id: '',
            // parent_org_name: '',
        })
        setErrors({})
        onClose()
    }

    const isSubmitting = loading || createOrganizationMutation.isPending || updateOrganizationMutation.isPending

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={1400}
            height={800}
            closable={!isSubmitting}
        >
            <div className="h-full flex flex-col bg-white dark:bg-gray-900">
                {/* Header */}
                <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 shrink-0">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                        <HiOutlineOfficeBuilding className="text-blue-600 dark:text-blue-400 text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            {mode === 'create' ? 'Create Organization' : 'Edit Organization'}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            {mode === 'create' 
                                ? 'Set up a new organization with access permissions'
                                : 'Update organization details and permissions'
                            }
                        </p>
                    </div>
                </div>

                {/* Form Content - Improved Layout */}
                <div className="flex-1 overflow-hidden">
                    <form onSubmit={handleSubmit} className="h-full flex">
                        {/* Left Column - Basic Information */}
                        <div className="w-1/2 p-6 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        Basic Information
                                    </h3>
                                </div>

                                {/* Organization Name */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Organization Name *
                                    </label>
                                    <Input
                                        type="text"
                                        placeholder="Enter organization name"
                                        value={formData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                        invalid={!!errors.name}
                                        disabled={isSubmitting}
                                        className="h-11"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-xs">{errors.name}</p>
                                    )}
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Description *
                                    </label>
                                    <textarea
                                        className="w-full px-3 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:text-gray-100 resize-none transition-colors"
                                        rows={4}
                                        placeholder="Describe the organization's purpose and scope..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        disabled={isSubmitting}
                                    />
                                    {errors.description && (
                                        <p className="text-red-500 text-xs">{errors.description}</p>
                                    )}
                                    <p className="text-xs text-gray-500">
                                        Provide a clear description of the organization purpose
                                    </p>
                                </div>

                                {/* Logo URL */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Logo URL (Optional)
                                    </label>
                                    <Input
                                        type="url"
                                        placeholder="https://example.com/logo.png"
                                        value={formData.logo}
                                        onChange={(e) => handleInputChange('logo', e.target.value)}
                                        invalid={!!errors.logo}
                                        disabled={isSubmitting}
                                        className="h-11"
                                    />
                                    {errors.logo && (
                                        <p className="text-red-500 text-xs">{errors.logo}</p>
                                    )}
                                    <p className="text-xs text-gray-500">
                                        Enter a direct URL to the organization logo
                                    </p>
                                </div>

                                {/* Logo Preview */}
                                {formData.logo && (
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Logo Preview
                                        </label>
                                        <div className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800/50 flex items-center justify-center">
                                            <img
                                                src={formData.logo}
                                                alt="Organization logo preview"
                                                className="h-16 w-16 object-contain rounded-lg"
                                                onError={(e) => {
                                                    const target = e.target as HTMLImageElement
                                                    target.style.display = 'none'
                                                    const parent = target.parentElement!
                                                    parent.innerHTML = '<div class="text-red-500 text-sm">Failed to load image</div>'
                                                }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column - Vessel Groups */}
                        <div className="w-1/2 p-6 overflow-y-auto">
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        Access Permissions
                                    </h3>
                                </div>

                                {/* Permitted Vessel Groups */}
                                <div className="space-y-4">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Permitted Vessel Groups
                                    </label>
                                    
                                    {/* Quick Actions */}
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="solid"
                                            onClick={handleSelectAll}
                                            disabled={isSubmitting || filteredVesselGroups.length === 0}
                                            className="text-xs px-3 py-2 bg-blue-600 hover:bg-blue-700"
                                        >
                                            Select All
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="default"
                                            onClick={handleRemoveAll}
                                            disabled={isSubmitting || filteredVesselGroups.length === 0}
                                            className="text-xs px-3 py-2"
                                        >
                                            Remove All
                                        </Button>
                                        {formData.permittedVesselGroups.length > 0 && (
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="plain"
                                                onClick={handleClearAllSelections}
                                                disabled={isSubmitting}
                                                className="text-xs px-3 py-2 text-red-600 hover:text-red-700"
                                            >
                                                Clear All
                                            </Button>
                                        )}
                                    </div>

                                    {/* Selected Groups Display */}
                                    {formData.permittedVesselGroups.length > 0 && (
                                        <div className="space-y-2">
                                            <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
                                                Selected Groups ({formData.permittedVesselGroups.length})
                                            </div>
                                            <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg border border-blue-200 dark:border-blue-800">
                                                {formData.permittedVesselGroups.map((groupId) => {
                                                    const group = vesselGroups.find(g => g.id === groupId)
                                                    return group ? (
                                                        <div
                                                            key={groupId}
                                                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-sm border border-blue-200 dark:border-blue-700 shrink-0"
                                                        >
                                                            <span className="font-medium truncate max-w-32">
                                                                {group.groupName || group.name}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    const newGroups = formData.permittedVesselGroups.filter(id => id !== groupId)
                                                                    handleInputChange('permittedVesselGroups', newGroups)
                                                                }}
                                                                disabled={isSubmitting}
                                                                className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5 transition-colors shrink-0"
                                                            >
                                                                <HiX className="w-3 h-3" />
                                                            </button>
                                                        </div>
                                                    ) : null
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* Search */}
                                    <div className="relative">
                                        <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        <Input
                                            type="text"
                                            placeholder="Search vessel groups..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            disabled={isSubmitting}
                                            className="pl-10 h-11"
                                        />
                                    </div>

                                    {/* Selection Area */}
                                    <div className="space-y-2">
                                        <div className="border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 h-80 flex flex-col">
                                            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 shrink-0">
                                                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Available Vessel Groups
                                                </div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    {searchTerm ? `Showing ${filteredVesselGroups.length} of ${vesselGroups.length} groups` : 'Select the groups this organization can access'}
                                                </div>
                                            </div>
                                            
                                            <div className="flex-1 overflow-y-auto p-2">
                                                {isLoadingVesselGroups ? (
                                                    <div className="flex items-center justify-center py-16">
                                                        <div className="flex items-center gap-3 text-gray-500">
                                                            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                                            <span className="text-sm">Loading vessel groups...</span>
                                                        </div>
                                                    </div>
                                                ) : filteredVesselGroups.length > 0 ? (
                                                    <div className="space-y-1">
                                                        {filteredVesselGroups.map((group: VesselGroup) => {
                                                            const isSelected = formData.permittedVesselGroups.includes(group.id)
                                                            return (
                                                                <div
                                                                    key={group.id}
                                                                    className={`
                                                                        flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 border
                                                                        ${isSelected 
                                                                            ? 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-700' 
                                                                            : 'border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:border-gray-200 dark:hover:border-gray-600'
                                                                        }
                                                                        ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}
                                                                    `}
                                                                    onClick={() => {
                                                                        if (!isSubmitting) {
                                                                            const groupId = group.id
                                                                            const currentGroups = formData.permittedVesselGroups
                                                                            const newGroups = isSelected
                                                                                ? currentGroups.filter(id => id !== groupId)
                                                                                : [...currentGroups, groupId]
                                                                            handleInputChange('permittedVesselGroups', newGroups)
                                                                        }
                                                                    }}
                                                                >
                                                                    <div className="flex items-center">
                                                                        <Checkbox
                                                                            checked={isSelected}
                                                                            disabled={isSubmitting}
                                                                            onChange={() => {}} // Handled by parent click
                                                                            className="pointer-events-none"
                                                                        />
                                                                    </div>
                                                                    
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate">
                                                                            {group.groupName || group.name}
                                                                        </div>
                                                                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                                            {group.vesselCount || 0} vessels • {group.status || 'active'}
                                                                        </div>
                                                                    </div>

                                                                    {isSelected && (
                                                                        <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center shrink-0">
                                                                            <div className="w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full"></div>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            )
                                                        })}
                                                    </div>
                                                ) : vesselGroups.length === 0 ? (
                                                    <div className="flex items-center justify-center py-16">
                                                        <div className="text-center">
                                                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                                                                <HiOutlineOfficeBuilding className="w-6 h-6 text-gray-400" />
                                                            </div>
                                                            <p className="text-gray-500 text-sm font-medium">No vessel groups available</p>
                                                            <p className="text-gray-400 text-xs mt-1">Create vessel groups to assign permissions</p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center py-16">
                                                        <div className="text-center">
                                                            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                                                                <HiSearch className="w-6 h-6 text-gray-400" />
                                                            </div>
                                                            <p className="text-gray-500 text-sm font-medium">No groups found</p>
                                                            <p className="text-gray-400 text-xs mt-1">Try adjusting your search term</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {/* Summary */}
                                        <div className="text-xs text-gray-500 dark:text-gray-400 text-center p-2">
                                            {formData.permittedVesselGroups.length === 0 ? (
                                                'No groups selected - organization will have no vessel access'
                                            ) : searchTerm ? (
                                                `${formData.permittedVesselGroups.length} total selected • ${filteredVesselGroups.filter(g => formData.permittedVesselGroups.includes(g.id)).length} visible`
                                            ) : (
                                                `${formData.permittedVesselGroups.length} of ${vesselGroups.length} groups selected`
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>

                {/* Actions - Fixed at bottom */}
                <div className="border-t border-gray-200 dark:border-gray-700 px-6 py-4 bg-gray-50 dark:bg-gray-800/30 shrink-0">
                    <div className="flex items-center justify-end gap-3">
                        <Button
                            type="button"
                            variant="plain"
                            onClick={handleClose}
                            disabled={isSubmitting}
                            className="px-6 py-2"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="solid"
                            loading={isSubmitting}
                            disabled={isSubmitting}
                            onClick={handleSubmit}
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700"
                        >
                            {isSubmitting 
                                ? `${mode === 'create' ? 'Creating' : 'Updating'}...` 
                                : `${mode === 'create' ? 'Create' : 'Update'} Organization`
                            }
                        </Button>
                    </div>
                </div>
            </div>
        </Dialog>
    )
}