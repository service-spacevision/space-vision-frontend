'use client'

import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle, HiUser } from 'react-icons/hi'
import type { User } from '../_services/usersService'

interface DeleteUserModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    user: User | null
    loading?: boolean
}

export default function DeleteUserModal({
    isOpen,
    onClose,
    onConfirm,
    user,
    loading = false
}: DeleteUserModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!user) return null

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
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
                            Delete User
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the user <strong className='text-red-500'>&quot;{user.email}&quot;</strong>. 
                        This action cannot be undone.
                    </p>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start space-x-3 mb-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                <HiUser className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {user.email}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    {user.fullName || user.username || 'No name'}
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Full Name:</span>
                                <span className="text-gray-900 dark:text-gray-100 text-right max-w-xs truncate">
                                    {user.fullName || 'Not provided'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Username:</span>
                                <span className="text-gray-900 dark:text-gray-100">{user.username || 'Not provided'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Role:</span>
                                <span className="text-gray-900 dark:text-gray-100">{user.role.displayName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Status:</span>
                                <span className="text-gray-900 dark:text-gray-100">{user.isActive ? 'Active' : 'Inactive'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Last Login:</span>
                                <span className="text-gray-900 dark:text-gray-100">
                                    {user.lastLoginAt ? formatDate(user.lastLoginAt) : 'Never'}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Created:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(user.createdAt)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Data Loss Warning
                                </p>
                                <p className="text-sm text-red-700 dark:text-red-300">
                                    Deleting this user will permanently remove their account, profile information, and all associated data. 
                                    Any content created by this user will remain but will no longer be associated with their account.
                                </p>
                            </div>
                        </div>
                    </div>

                    {user.isActive && (
                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                            <div className="flex items-start space-x-2">
                                <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                        Active User Warning
                                    </p>
                                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                        This user is currently active. Consider deactivating the account first if you want to preserve their data.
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
                        {loading ? 'Deleting...' : 'Delete User'}
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}