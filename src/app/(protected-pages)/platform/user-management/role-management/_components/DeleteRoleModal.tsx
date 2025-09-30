'use client'

import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle, HiOutlineShieldCheck } from 'react-icons/hi'
import type { Role } from '../types'

interface DeleteRoleModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    role: Role | null
    loading?: boolean
}

export default function DeleteRoleModal({
    isOpen,
    onClose,
    onConfirm,
    role,
    loading = false
}: DeleteRoleModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!role) return null

    // Calculate permission count
    let permissionCount = 0
    if (role.permissions) {
        try {
            const apiPerms = Array.isArray(role.permissions.api_permissions) ? role.permissions.api_permissions : []
            const componentPerms = Array.isArray(role.permissions.component_permissions) ? role.permissions.component_permissions : []
            const navPerms = Array.isArray(role.permissions.navigation_permissions) ? role.permissions.navigation_permissions : []
            permissionCount = apiPerms.length + componentPerms.length + navPerms.length
        } catch {
            permissionCount = 0
        }
    }

    const vesselGroupCount = role.permittedVesselGroups?.length || 0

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
                            Delete Role
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the role <strong className='text-red-500'>&quot;{role.displayName}&quot;</strong>. 
                        This action cannot be undone.
                    </p>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start space-x-3 mb-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                <HiOutlineShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {role.displayName}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                                    {role.name}
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Description:</span>
                                <span className="text-gray-900 dark:text-gray-100 text-right max-w-xs truncate">
                                    {role.description || 'No description'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Permissions:</span>
                                <span className="text-gray-900 dark:text-gray-100">{permissionCount} permissions</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Vessel Groups:</span>
                                <span className="text-gray-900 dark:text-gray-100">{vesselGroupCount} groups</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">System Role:</span>
                                <span className="text-gray-900 dark:text-gray-100">{role.isSystem ? 'Yes' : 'No'}</span>
                            </div>
                        </div>
                    </div>

                    {role.isSystem && (
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                        System Role Warning
                                    </p>
                                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                        This is a system role. Deleting it may affect core functionality of the application.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {(permissionCount > 0 || vesselGroupCount > 0) && (
                        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                        Data Loss Warning
                                    </p>
                                    <p className="text-sm text-red-700 dark:text-red-300">
                                        Deleting this role will permanently remove all associated permissions and vessel group access. 
                                        Users with this role will lose their assigned permissions.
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
                        {loading ? 'Deleting...' : 'Delete Role'}
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}