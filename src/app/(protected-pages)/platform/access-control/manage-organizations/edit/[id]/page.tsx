'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Checkbox } from '@/components/ui'
import { HiOutlineOfficeBuilding, HiX, HiSearch, HiArrowLeft } from 'react-icons/hi'
import { useUpdateOrganization, useOrganization } from '../../_api/useOrganization'
import { useAllVesselGroups } from '../../../../vessel-management/group-overview/_api/useGroup'
import type { VesselGroup } from '../../../../vessel-management/group-overview/types'

// Interface for the organization edit form
interface OrganizationFormData {
    name: string
    description: string
    logo?: string
    permittedVesselGroups: number[]
}

export default function EditOrganizationPage() {
    const router = useRouter()
    const params = useParams()
    const organizationName = params.id as string
    
    const [formData, setFormData] = useState<OrganizationFormData>({
        name: '',
        description: '',
        logo: '',
        permittedVesselGroups: [],
    })

    const [errors, setErrors] = useState<Record<string, string>>({})
    const [searchTerm, setSearchTerm] = useState('')

    // API hooks
    const updateOrganizationMutation = useUpdateOrganization()
    const { 
        data: organizationResponse, 
        isLoading: isLoadingOrganization 
    } = useOrganization(organizationName)
    const { 
        data: vesselGroupsResponse, 
        isLoading: isLoadingVesselGroups 
    } = useAllVesselGroups()
    
    // Extract data
    const organization = organizationResponse?.data
    const vesselGroups: VesselGroup[] = vesselGroupsResponse?.data || []

    console.log('Organization:', organization);
    console.log('Vessel Groups:', vesselGroups);

    // Initialize form data when organization is loaded
    useEffect(() => {
        if (organization) {
            setFormData({
                name: organization.name || '',
                description: organization.description || '',
                logo: organization.logo || '',
                permittedVesselGroups: organization.permittedVesselGroups || [],
            })
        }
    }, [organization])
    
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

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            try {
                const submitData = {
                    name: organizationName, // Use the original organization name for the API call
                    description: formData.description,
                    logo: formData.logo?.trim() || undefined,
                    permittedVesselGroups: formData.permittedVesselGroups
                }

                await updateOrganizationMutation.mutateAsync(submitData)
                console.log('Organization updated successfully!')
                
                // Navigate back to organizations list
                router.push('/platform/access-control/manage-organizations')
            } catch (error) {
                console.error('Error updating organization:', error)
            }
        }
    }

    const handleCancel = () => {
        router.back()
    }

    const isSubmitting = updateOrganizationMutation.isPending
    const isLoading = isLoadingOrganization || isLoadingVesselGroups

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-2 border-blue-base border-t-transparent mx-auto mb-4"></div>
                    <div className="text-lg text-gray-700 dark:text-gray-300 mb-2">Loading organization...</div>
                    <div className="text-sm text-gray-500">Please wait while we fetch the details</div>
                </div>
            </div>
        )
    }

    if (!organization) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <HiOutlineOfficeBuilding className="w-8 h-8 text-red-600 dark:text-red-400" />
                    </div>
                    <div className="text-lg text-red-600 dark:text-red-400 mb-2">Organization not found</div>
                    <div className="text-sm text-gray-500 mb-6">The organization you&apos;re looking for doesn&apos;t exist</div>
                    <Button
                        variant="solid"
                        onClick={() => router.push('/platform/access-control/manage-organizations')}
                        className="bg-blue-base hover:bg-blue-medium"
                    >
                        Back to Organizations
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            {/* Modern Header */}
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <Button
                                type="button"
                                variant="plain"
                                onClick={handleCancel}
                                disabled={isSubmitting}
                                className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                            >
                                <HiArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                            </Button>
                            
                            <nav className="flex items-center space-x-2 text-sm">
                                <span className="text-gray-500 dark:text-gray-400">Organizations</span>
                                <span className="text-gray-300 dark:text-gray-600">/</span>
                                <span className="text-gray-500 dark:text-gray-400">{organization?.name || 'Edit'}</span>
                                <span className="text-gray-300 dark:text-gray-600">/</span>
                                <span className="text-gray-900 dark:text-gray-100 font-medium">Edit</span>
                            </nav>
                        </div>
                        
                        <div className="hidden md:flex items-center space-x-2">
                            <div className="flex items-center space-x-2 px-3 py-1.5 bg-blue-base/10 dark:bg-blue-base/20 rounded-full">
                                <div className="w-2 h-2 bg-blue-base rounded-full"></div>
                                <span className="text-xs font-medium text-blue-base dark:text-blue-lighter">Edit Mode</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="max-w-6xl mx-auto px-6 py-8">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                        <HiOutlineOfficeBuilding className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                        Edit Organization
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Update {organization?.name || 'organization'} details, branding, and configure access permissions for vessel groups
                    </p>
                </div>

                {/* Main Form Container */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <form onSubmit={handleSubmit} className="divide-y divide-gray-200 dark:divide-gray-700">
                        {/* Basic Information Section */}
                        <div className="p-8 bg-gray-50 dark:bg-gray-800">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-8 h-8 bg-blue-base text-white rounded-lg flex items-center justify-center">
                                    <HiOutlineOfficeBuilding className="w-4 h-4" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                        Basic Information
                                    </h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Update the organization details and branding
                                    </p>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Left Column - Form Fields */}
                                <div className="space-y-6">

                                    {/* Organization Name */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-blue-base rounded-full"></span>
                                            Organization Name *
                                        </label>
                                        <Input
                                            type="text"
                                            placeholder="Enter organization name"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            invalid={!!errors.name}
                                            disabled
                                            className="h-12 text-base"
                                            
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-sm flex items-center gap-2">
                                                <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-blue-base rounded-full"></span>
                                            Description *
                                        </label>
                                        <textarea
                                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-base focus:border-transparent dark:bg-gray-700/50 dark:text-gray-100 resize-none transition-all duration-200 text-base"
                                            rows={4}
                                            placeholder="Describe the organization's purpose and scope..."
                                            value={formData.description}
                                            onChange={(e) => handleInputChange('description', e.target.value)}
                                            disabled={isSubmitting}
                                        />
                                        {errors.description && (
                                            <p className="text-red-500 text-sm flex items-center gap-2">
                                                <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                                {errors.description}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Provide a clear description of the organization&apos;s purpose
                                        </p>
                                    </div>

                                    {/* Logo URL */}
                                    <div className="space-y-3">
                                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-blue-base rounded-full"></span>
                                            Logo URL <span className="text-gray-400 font-normal">(Optional)</span>
                                        </label>
                                        <Input
                                            type="url"
                                            placeholder="https://example.com/logo.png"
                                            value={formData.logo}
                                            onChange={(e) => handleInputChange('logo', e.target.value)}
                                            invalid={!!errors.logo}
                                            disabled={isSubmitting}
                                            className="h-12 text-base"
                                        />
                                        {errors.logo && (
                                            <p className="text-red-500 text-sm flex items-center gap-2">
                                                <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                                                {errors.logo}
                                            </p>
                                        )}
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Enter a direct URL to the organization logo
                                        </p>
                                    </div>
                                </div>

                                {/* Right Column - Logo Preview */}
                                <div className="flex items-center justify-center">
                                    {formData.logo ? (
                                        <div className="text-center space-y-4">
                                            <div className="inline-block p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600">
                                                <img
                                                    src={formData.logo}
                                                    alt="Organization logo preview"
                                                    className="h-24 w-24 object-contain rounded-xl"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement
                                                        target.style.display = 'none'
                                                        const parent = target.parentElement!
                                                        parent.innerHTML = '<div class="text-red-500 text-sm">Failed to load image</div>'
                                                    }}
                                                />
                                            </div>
                                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Logo Preview</p>
                                        </div>
                                    ) : (
                                        <div className="text-center space-y-4">
                                            <div className="inline-block p-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600">
                                                <HiOutlineOfficeBuilding className="h-16 w-16 text-gray-400 mx-auto" />
                                            </div>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">Logo preview will appear here</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Access Permissions Section */}
                        <div className="p-8 bg-gray-50 dark:bg-gray-800">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-8 h-8 bg-blue-medium text-white rounded-lg flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                        Access Permissions
                                    </h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Configure vessel group access for this organization
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                            Vessel Groups Access
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            Select which vessel groups this organization can access
                                        </p>
                                    </div>
                                    
                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="solid"
                                            onClick={handleSelectAll}
                                            disabled={isSubmitting || filteredVesselGroups.length === 0}
                                            className="text-xs px-3 py-1.5 bg-blue-base hover:bg-blue-medium rounded-lg"
                                        >
                                            Select All
                                        </Button>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="plain"
                                            onClick={handleClearAllSelections}
                                            disabled={isSubmitting || formData.permittedVesselGroups.length === 0}
                                            className="text-xs px-3 py-1.5 text-red-600 hover:text-red-700 rounded-lg"
                                        >
                                            Clear All
                                        </Button>
                                    </div>
                                </div>

                                <div className="relative">
                                    <HiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <Input
                                        type="text"
                                        placeholder="Search vessel groups..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        disabled={isSubmitting}
                                        className="pl-12 h-12 text-base rounded-xl"
                                    />
                                </div>

                                {formData.permittedVesselGroups.length > 0 && (
                                    <div className="bg-blue-base/5 dark:bg-blue-base/10 rounded-xl p-4 border border-blue-base/20 dark:border-blue-base/30">
                                        <div className="flex items-center justify-between mb-3">
                                            <h4 className="text-sm font-semibold text-blue-base dark:text-blue-lighter">
                                                Selected Groups ({formData.permittedVesselGroups.length})
                                            </h4>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="plain"
                                                onClick={handleClearAllSelections}
                                                disabled={isSubmitting}
                                                className="text-xs text-blue-base hover:text-blue-medium dark:text-blue-lighter dark:hover:text-blue-base"
                                            >
                                                Remove all
                                            </Button>
                                        </div>
                                        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                                            {formData.permittedVesselGroups.map((groupId) => {
                                                const group = vesselGroups.find(g => g.id === groupId)
                                                return group ? (
                                                    <div
                                                        key={groupId}
                                                        className="inline-flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg text-sm border border-gray-200 dark:border-gray-600 shadow-sm"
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
                                                            className="hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full p-1 transition-colors"
                                                        >
                                                            <HiX className="w-3 h-3 text-gray-500" />
                                                        </button>
                                                    </div>
                                                ) : null
                                            })}
                                        </div>
                                    </div>
                                )}

                                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-600 overflow-hidden">
                                    <div className="p-4 border-b border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-blue-base rounded-full"></div>
                                                <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                                    Available Vessel Groups
                                                </h4>
                                            </div>
                                            {!isLoadingVesselGroups && (
                                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                                    {filteredVesselGroups.length} groups
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            Click to select or deselect groups
                                        </p>
                                    </div>
                                    
                                    <div className="h-64 overflow-y-auto p-3">
                                        {isLoadingVesselGroups ? (
                                            <div className="flex items-center justify-center h-full">
                                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-base border-t-transparent"></div>
                                            </div>
                                        ) : filteredVesselGroups.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center h-full text-center py-8">
                                                <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center mb-3">
                                                    <HiSearch className="w-6 h-6 text-gray-400" />
                                                </div>
                                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                                                    {searchTerm ? 'No matching vessel groups found' : 'No vessel groups available'}
                                                </p>
                                                {searchTerm && (
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="plain"
                                                        onClick={() => setSearchTerm('')}
                                                        className="text-xs text-orange-600 hover:text-orange-800"
                                                    >
                                                        Clear search
                                                    </Button>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                {filteredVesselGroups.map((group) => {
                                                    const isSelected = formData.permittedVesselGroups.includes(group.id)
                                                    return (
                                                        <div
                                                            key={group.id}
                                                            className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                                                                isSelected
                                                                    ? 'border-orange-300 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-600 shadow-sm'
                                                                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-white dark:hover:bg-gray-700/30'
                                                            }`}
                                                            onClick={() => {
                                                                if (!isSubmitting) {
                                                                    const newGroups = isSelected
                                                                        ? formData.permittedVesselGroups.filter(id => id !== group.id)
                                                                        : [...formData.permittedVesselGroups, group.id]
                                                                    handleInputChange('permittedVesselGroups', newGroups)
                                                                }
                                                            }}
                                                        >
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-3">
                                                                    <Checkbox
                                                                        checked={isSelected}
                                                                        onChange={() => {}}
                                                                        disabled={isSubmitting}
                                                                        className="pointer-events-none"
                                                                    />
                                                                    <div>
                                                                        <div className="font-medium text-gray-900 dark:text-gray-100">
                                                                            {group.groupName || group.name}
                                                                        </div>
                                                                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                                            Vessel Group
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                {group.vesselCount !== undefined && (
                                                                    <div className="text-xs font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-full">
                                                                        {group.vesselCount} vessels
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-4 text-center">
                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        {formData.permittedVesselGroups.length === 0 ? (
                                            '⚠️ No groups selected - organization will have no vessel access'
                                        ) : searchTerm ? (
                                            `✅ ${formData.permittedVesselGroups.length} groups selected • ${filteredVesselGroups.filter(g => formData.permittedVesselGroups.includes(g.id)).length} visible`
                                        ) : (
                                            `✅ ${formData.permittedVesselGroups.length} of ${vesselGroups.length} groups selected`
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="p-8 bg-white dark:bg-gray-900">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                {/* Status Indicators */}
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${formData.name && formData.description ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Form: {formData.name && formData.description ? 'Complete' : 'Incomplete'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${formData.permittedVesselGroups.length > 0 ? 'bg-blue-base' : 'bg-gray-300'}`}></div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Groups: {formData.permittedVesselGroups.length} selected
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-3">
                                    <Button
                                        type="button"
                                        variant="plain"
                                        onClick={handleCancel}
                                        disabled={isSubmitting}
                                        className="px-6 py-3 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="solid"
                                        loading={isSubmitting}
                                        disabled={isSubmitting}
                                        className="px-8 py-3 bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter text-white font-semibold rounded-xl transition-all duration-200"
                                    >
                                        {isSubmitting ? 'Updating Organization...' : 'Update Organization'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}