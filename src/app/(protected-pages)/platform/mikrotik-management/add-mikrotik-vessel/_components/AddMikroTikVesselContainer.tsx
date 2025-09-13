'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import {  HiOutlineWifi } from 'react-icons/hi'
import { MikroTikVesselFormData } from './types'
import { AddMikroTikVesselForm } from './AddMikroTikVesselForm'


export default function AddMikroTikVesselContainer() {
    const [isSubmitting, setIsSubmitting] = useState(false)



    const handleSubmit = async (data: MikroTikVesselFormData) => {
        setIsSubmitting(true)
        try {
            // TODO: Integrate with actual API
            console.log('Submitting MikroTik vessel data:', data)
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000))
            
            // Success - redirect or show success message
            // router.push('/platform/mikrotik-management')
            console.log('Successfully added MikroTik vessel')
            
        } catch (error) {
            console.error('Error adding MikroTik vessel:', error)
        } finally {
            setIsSubmitting(false)
        }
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
                                        Add MikroTik Vessel
                                    </h1>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Configure a new MikroTik router for vessel connectivity
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                    <div className="p-6">
                        <AddMikroTikVesselForm
                            onSubmit={handleSubmit}
                            loading={isSubmitting}
                        />
                    </div>
                </Card>
            </div>
        </div>
    )
}