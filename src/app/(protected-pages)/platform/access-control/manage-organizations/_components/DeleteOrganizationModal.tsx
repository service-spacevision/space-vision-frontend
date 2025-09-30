'use client'

import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle, HiOutlineOfficeBuilding } from 'react-icons/hi'
import type { Organization } from '../_services/organizationService'

interface DeleteOrganizationModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    organization: Organization | null
    loading?: boolean
}

export default function DeleteOrganizationModal({
    isOpen,
    onClose,
    onConfirm,
    organization,
    loading = false
}: DeleteOrganizationModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!organization) return null

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const vesselGroupCount = organization.permittedVesselGroups?.length || 0

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={500}
            closable={!loading}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                        <HiOutlineExclamationCircle className="text-red-600 dark:text-red-400 text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Delete Organization
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the organization <strong className='text-red-500'>&quot;{organization.name}&quot;</strong>. 
                        This action cannot be undone.
                    </p>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start space-x-3 mb-4">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                {organization.logo ? (
                                    <img 
                                        src={organization.logo} 
                                        alt={organization.name}
                                        className="w-6 h-6 object-contain rounded"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement
                                            target.style.display = 'none'
                                            const parent = target.parentElement!
                                            parent.innerHTML = `<span class="text-xs font-medium text-blue-600 dark:text-blue-400">${organization.name.charAt(0).toUpperCase()}</span>`
                                        }}
                                    />
                                ) : (
                                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                                        {organization.name.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {organization.name}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    ID: {organization.id}
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-start">
                                <span className="text-gray-600 dark:text-gray-400">Description:</span>
                                <span className="text-gray-900 dark:text-gray-100 text-right max-w-xs">
                                    {organization.description || 'No description'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Parent Organization:</span>
                                <span className="text-gray-900 dark:text-gray-100">
                                    {organization.parent_org_name || 'None'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Subscription ID:</span>
                                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                    {organization.subscription_id || 'N/A'}
                                </Badge>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Vessel Groups:</span>
                                <span className="text-gray-900 dark:text-gray-100">{vesselGroupCount} groups</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Created:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(organization.createdAt)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Last Updated:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(organization.updatedAt)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Organization Data Loss Warning
                                </p>
                                <p className="text-sm text-red-700 dark:text-red-300">
                                    Deleting this organization will permanently remove all organizational data, 
                                    user associations, and access permissions. All users belonging to this organization 
                                    will lose their organizational context.
                                </p>
                            </div>
                        </div>
                    </div>

                    {vesselGroupCount > 0 && (
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                        Vessel Groups Warning
                                    </p>
                                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                        This organization has access to {vesselGroupCount} vessel group{vesselGroupCount !== 1 ? 's' : ''}. 
                                        Make sure to reassign these vessel groups to another organization before deletion.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {organization.parent_org_name && (
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                                        Hierarchy Impact
                                    </p>
                                    <p className="text-sm text-blue-700 dark:text-blue-300">
                                        This organization is part of the &quot;{organization.parent_org_name}&quot; hierarchy. 
                                        Deleting it may affect organizational structure and reporting.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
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
                        type="button"
                        variant="solid"
                        color="red"
                        loading={loading}
                        disabled={loading}
                        onClick={handleConfirm}
                    >
                        {loading ? 'Deleting...' : 'Delete Organization'}
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}