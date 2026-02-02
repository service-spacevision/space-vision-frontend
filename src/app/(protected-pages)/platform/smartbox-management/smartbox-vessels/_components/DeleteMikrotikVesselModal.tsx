'use client'

import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import { HiOutlineExclamationCircle, HiServer } from 'react-icons/hi'
import type { MikrotikVessel } from '../types'

interface DeleteMikrotikVesselModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    vessel: MikrotikVessel | null
    loading?: boolean
}

export default function DeleteMikrotikVesselModal({
    isOpen,
    onClose,
    onConfirm,
    vessel,
    loading = false
}: DeleteMikrotikVesselModalProps) {
    const handleClose = () => {
        if (!loading) {
            onClose()
        }
    }

    const handleConfirm = () => {
        onConfirm()
    }

    if (!vessel) return null

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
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
                            Delete Mikrotik Vessel
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            This action cannot be undone
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        You are about to delete the Mikrotik vessel <strong className='text-red-500'>&quot;{vessel.vesselName}&quot;</strong>. 
                        This action cannot be undone.
                    </p>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <div className="flex items-start space-x-3 mb-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                <HiServer className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                    {vessel.vesselName}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    ID: {vessel.id}
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Router IP:</span>
                                <span className="font-mono text-gray-900 dark:text-gray-100">{vessel.routerIp}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">API Port:</span>
                                <span className="font-mono text-gray-900 dark:text-gray-100">{vessel.apiPort}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Created:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(vessel.createdAt)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Last Updated:</span>
                                <span className="text-gray-900 dark:text-gray-100">{formatDate(vessel.updatedAt)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Configuration Loss Warning
                                </p>
                                <p className="text-sm text-red-700 dark:text-red-300">
                                    Deleting this Mikrotik vessel will permanently remove all router configuration data, 
                                    connection settings, and any associated monitoring information. This action cannot be reversed.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3 mt-4">
                        <div className="flex items-start space-x-2">
                            <HiOutlineExclamationCircle className="w-4 h-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                                    Network Impact
                                </p>
                                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                                    Make sure the router at {vessel.routerIp}:{vessel.apiPort} is no longer in use 
                                    or has been properly reconfigured before deletion.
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