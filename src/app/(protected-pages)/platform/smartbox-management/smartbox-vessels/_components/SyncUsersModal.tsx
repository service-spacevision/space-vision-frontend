'use client'

import { Dialog, Spinner } from '@/components/ui'
import { HiCheckCircle, HiXCircle } from 'react-icons/hi'

interface SyncUsersModalProps {
    isOpen: boolean
    onClose: () => void
    success?: boolean
    message?: string
    vesselName?: string
    syncedCount?: number
    loading?: boolean
}

const SyncUsersModal = ({ 
    isOpen, 
    onClose, 
    success, 
    message, 
    vesselName,
    syncedCount,
    loading = false
}: SyncUsersModalProps) => {
    return (
        <Dialog
            isOpen={isOpen}
            onClose={loading ? () => {} : onClose}
            width={500}
        >
            <div className="p-6">
                <div className="flex flex-col items-center text-center">
                    {loading ? (
                        <>
                            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4">
                                <Spinner size={40} className="text-blue-600 dark:text-blue-400" />
                            </div>
                            
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                Syncing Users...
                            </h3>
                            
                            {vesselName && (
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    Vessel: <span className="font-medium">{vesselName}</span>
                                </p>
                            )}
                            
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                Please wait while we sync the users for this vessel...
                            </p>
                        </>
                    ) : (
                        <>
                            {success ? (
                                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-4">
                                    <HiCheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                                </div>
                            ) : (
                                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
                                    <HiXCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
                                </div>
                            )}
                            
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                                {success ? 'Users Synced Successfully!' : 'Sync Failed'}
                            </h3>
                            
                            {vesselName && (
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                    Vessel: <span className="font-medium">{vesselName}</span>
                                </p>
                            )}
                            
                            <p className="text-gray-700 dark:text-gray-300 mb-4">
                                {message}
                            </p>
                            
                            {success && syncedCount !== undefined && (
                                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4 w-full">
                                    <p className="text-sm text-blue-800 dark:text-blue-300">
                                        <span className="font-semibold text-lg">{syncedCount}</span> user(s) synced
                                    </p>
                                </div>
                            )}
                            
                            <button
                                onClick={onClose}
                                className={`w-full mt-2 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                                    success 
                                        ? 'bg-green-600 hover:bg-green-700 text-white' 
                                        : 'bg-red-600 hover:bg-red-700 text-white'
                                }`}
                            >
                                Close
                            </button>
                        </>
                    )}
                </div>
            </div>
        </Dialog>
    )
}

export default SyncUsersModal
