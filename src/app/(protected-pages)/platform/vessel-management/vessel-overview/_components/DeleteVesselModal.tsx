'use client'

import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle } from 'react-icons/hi'
import type { Vessel } from '../types'

interface DeleteVesselModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    vessel: Vessel | null
    loading?: boolean
}

export default function DeleteVesselModal({
    isOpen,
    onClose,
    onConfirm,
    vessel,
    loading = false
}: DeleteVesselModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!vessel) return null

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
                            Delete Vessel
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the vessel <strong className='text-red-500'>&quot;{vessel.name}&quot;</strong>. 
                        This action cannot be undone.
                    </p>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Vessel Kit Number:</span>
                                <span className="font-mono text-gray-900 dark:text-gray-100">{vessel.vesselsKitNumber}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Subscription Plan:</span>
                                <span className="text-gray-900 dark:text-gray-100">{vessel.subscriptionPlan}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">Group:</span>
                                <span className="text-gray-900 dark:text-gray-100">{vessel.groupName}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                    Warning
                                </p>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                    Deleting this vessel will permanently remove all associated data and subscription information.
                                </p>
                            </div>
                        </div>
                    </div>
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
                        {loading ? 'Deleting...' : 'Delete Vessel'}
                    </Button>
                </div>
            </div>
        </Dialog>
    )
}