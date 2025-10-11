'use client'

import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle, HiOutlineShieldCheck } from 'react-icons/hi'
import type { Permission } from '../types'

interface DeletePermissionModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    permission: Permission | null
    loading?: boolean
}

export default function DeletePermissionModal({
    isOpen,
    onClose,
    onConfirm,
    permission,
    loading = false
}: DeletePermissionModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!permission) return null

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const formatScope = (scope: string) => {
        if (!scope) return 'Unknown'
        switch (scope) {
            case 'own': return 'Own'
            case 'organization': return 'Organization'
            case 'global': return 'Global'
            default: return scope
        }
    }

    const formatCategory = (category: string) => {
        if (!category) return 'Unknown'
        return category.charAt(0).toUpperCase() + category.slice(1)
    }

    const formatSection = (section: string) => {
        if (!section) return 'Unknown'
        return section.charAt(0).toUpperCase() + section.slice(1)
    }

    const getScopeBadgeColor = (scope: string) => {
        if (!scope) return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        switch (scope) {
            case 'own': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            case 'organization': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
            case 'global': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }
    }

    const getCategoryBadgeColor = (category: string) => {
        if (!category) return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        switch (category) {
            case 'navigation': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
            case 'api': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
            case 'data': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200'
            case 'system': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
            default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
        }
    }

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
                            Delete Permission
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the permission <strong className='text-red-500'>&quot;{permission.name}&quot;</strong>.
                        This action cannot be undone.
                    </p>

                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start space-x-3 mb-4">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <HiOutlineShieldCheck className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {permission.name}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    ID: {permission.id}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Resource:</span>
                                <span className="font-medium text-gray-900 dark:text-gray-100">{permission.resource}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Action:</span>
                                <span className="font-medium text-gray-900 dark:text-gray-100">{permission.action}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Scope:</span>
                                <Badge className={getScopeBadgeColor(permission.scope)}>
                                    {formatScope(permission.scope)}
                                </Badge>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Category:</span>
                                <Badge className={getCategoryBadgeColor(permission.category)}>
                                    {formatCategory(permission.category)}
                                </Badge>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Section:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatSection(permission.section)}</span>
                            </div>
                            <div className="flex justify-between items-start">
                                <span className="text-gray-600 dark:text-gray-400">Description:</span>
                                <span className="text-gray-900 dark:text-gray-100 text-right max-w-xs">
                                    {permission.description || 'No description'}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-gray-600 dark:text-gray-400">Created:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(permission.createdAt)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Access Control Warning
                                </p>
                                <p className="text-sm text-red-700 dark:text-red-300">
                                    Deleting this permission will permanently remove it from the system.
                                    Any roles or users that depend on this permission will lose the associated access rights.
                                </p>
                            </div>
                        </div>
                    </div>

                    {permission.scope === 'global' && (
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                        Global Permission Warning
                                    </p>
                                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                        This is a global permission that may affect system-wide access.
                                        Ensure this permission is not critical for application functionality.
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
                        {loading ? 'Deleting...' : 'Delete Permission'}
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}