'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { HiOutlineWifi } from 'react-icons/hi'
import { MikroTikVesselFormData } from './types'
import { AddMikroTikVesselForm } from './AddMikroTikVesselForm'
import { useAddMikrotikVessel } from '../../smartbox-status/_api/useMikrotik'



export default function AddMikroTikVesselContainer() {
    const [successMessage, setSuccessMessage] = useState<string>('')
    const [errorMessage, setErrorMessage] = useState<string>('')

    
    const addVesselMutation = useAddMikrotikVessel()

    const handleSubmit = async (data: MikroTikVesselFormData) => {
        setErrorMessage('')
        setSuccessMessage('')
        
        addVesselMutation.mutate({
            vesselName: data.vesselName,
            routerIp: data.routerIp,
            apiPort: data.apiPort
        }, {
            onSuccess: (response) => {
                if (response.success) {
                    setSuccessMessage(response.message)
                    console.log('Successfully added MikroTik vessel:', response.data)
                    
                    // // Redirect after a short delay to show success message
                    // setTimeout(() => {
                    //     router.push('/platform/mikrotik-management')
                    // }, 2000)
                } else {
                    setErrorMessage(response.message || 'Failed to add MikroTik vessel')
                }
            },
            onError: (error: unknown) => {
                console.error('Error adding MikroTik vessel:', error)
                
                let errorMsg = 'An unexpected error occurred while adding the vessel'
                
                if (error && typeof error === 'object') {
                    if ('response' in error && error.response && typeof error.response === 'object') {
                        if ('data' in error.response && error.response.data && typeof error.response.data === 'object') {
                            if ('message' in error.response.data && typeof error.response.data.message === 'string') {
                                errorMsg = error.response.data.message
                            }
                        }
                    } else if ('message' in error && typeof error.message === 'string') {
                        errorMsg = error.message
                    }
                }
                
                setErrorMessage(errorMsg)
            }
        })
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            {/* <Button
                                variant="plain"
                                size="sm"
                                icon={<HiOutlineArrowLeft />}
                                onClick={handleGoBack}
                                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                            >
                                Back
                            </Button> */}
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                    <HiOutlineWifi className="text-primary text-lg" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                                        Add Smartbox Vessel
                                    </h1>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Configure a new Smartbox router for vessel connectivity
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Success Message */}
                {successMessage && (
                    <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                            </div>
                            <p className="text-green-800 dark:text-green-200 font-medium">
                                {successMessage}
                            </p>
                        </div>
                        <p className="text-green-700 dark:text-green-300 text-sm mt-1 ml-7">
                            Redirecting to MikroTik management...
                        </p>
                    </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                    <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">!</span>
                            </div>
                            <p className="text-red-800 dark:text-red-200 font-medium">
                                Error adding vessel
                            </p>
                        </div>
                        <p className="text-red-700 dark:text-red-300 text-sm mt-1 ml-7">
                            {errorMessage}
                        </p>
                    </div>
                )}

                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <div className="p-6">
                        <AddMikroTikVesselForm
                            onSubmit={handleSubmit}
                            loading={addVesselMutation.isPending}
                        />
                    </div>
                </Card>
            </div>
        </div>
    )
}