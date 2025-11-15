'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { HiOutlineServer, HiOutlineGlobeAlt, HiOutlineCog, HiOutlineCheckCircle } from 'react-icons/hi'
import type { MikroTikVesselFormData, FormErrors, MikroTikVesselFormProps } from './types'

const defaultFormData: MikroTikVesselFormData = {
    vesselName: '',
    routerIp: '188.40.21.170',
    apiPort: 8728, // Default Smartbox API port
}

export function AddMikroTikVesselForm({ 
    onSubmit, 
    loading = false, 
    initialData = {} 
}: MikroTikVesselFormProps) {
    const [formData, setFormData] = useState<MikroTikVesselFormData>({
        ...defaultFormData,
        ...initialData
    })
    
    const [errors, setErrors] = useState<FormErrors>({})
    const [submitted, setSubmitted] = useState(false)

    const handleInputChange = (field: keyof MikroTikVesselFormData, value: string | number) => {
        setFormData(prev => ({
            ...prev,
            [field]: field === 'apiPort' ? Number(value) : value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const validateIpAddress = (ip: string): boolean => {
        const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
        return ipRegex.test(ip)
    }

    const validatePort = (port: number): boolean => {
        return !isNaN(port) && port >= 1 && port <= 65535
    }

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        // Vessel Name validation
        if (!formData.vesselName.trim()) {
            newErrors.vesselName = 'Vessel name is required'
        } else if (formData.vesselName.trim().length < 2) {
            newErrors.vesselName = 'Vessel name must be at least 2 characters'
        }

        // Router IP validation
        if (!formData.routerIp.trim()) {
            newErrors.routerIp = 'Router IP is required'
        } else if (!validateIpAddress(formData.routerIp.trim())) {
            newErrors.routerIp = 'Please enter a valid IP address'
        }

        // API Port validation
        if (!formData.apiPort || formData.apiPort === 0) {
            newErrors.apiPort = 'API port is required'
        } else if (!validatePort(formData.apiPort)) {
            newErrors.apiPort = 'Port must be between 1 and 65535'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
        
        if (validateForm()) {
            await onSubmit(formData)
            // Reset form on successful submission
            setFormData(defaultFormData)
            setErrors({})
            setSubmitted(false)
        }
    }

    const resetForm = () => {
        setFormData(defaultFormData)
        setErrors({})
        setSubmitted(false)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <HiOutlineServer className="text-primary text-2xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Smartbox Router Configuration
                </h2>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Configure your vessel&apos;s Smartbox router for remote
                    management and monitoring. Ensure the router is accessible
                    via the internet and API access is enabled.
                </p>
            </div>

            {/* Configuration Steps Info */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h3 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                    Before you begin:
                </h3>
                <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                    <li>
                        • Ensure the Smartbox router has a public IP address
                    </li>
                    <li>• API service must be enabled on the router</li>
                    <li>
                        • Configure firewall rules to allow API access from our
                        servers
                    </li>
                    <li>• Default API port is 8728 (can be customized)</li>
                </ul>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Vessel Information */}
                <Card className="border border-gray-200 dark:border-gray-700">
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <HiOutlineCheckCircle className="text-gray-400 text-lg" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                                Vessel Information
                            </h3>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Vessel Name *
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Enter vessel name (e.g., Atlantic Voyager)"
                                    value={formData.vesselName}
                                    onChange={(e) =>
                                        handleInputChange(
                                            'vesselName',
                                            e.target.value,
                                        )
                                    }
                                    invalid={!!errors.vesselName}
                                    disabled={loading}
                                    className="w-full"
                                />
                                {errors.vesselName && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.vesselName}
                                    </p>
                                )}
                                <p className="text-xs text-gray-500 mt-1">
                                    This will be used to identify the vessel in
                                    the system
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Network Configuration */}
                <Card className="border border-gray-200 dark:border-gray-700">
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <HiOutlineGlobeAlt className="text-gray-400 text-lg" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                                Network Configuration
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Router IP *
                                </label>
                                <Input
                                    type="text"
                                    placeholder="192.168.1.1"
                                    value={formData.routerIp}
                                    onChange={(e) =>
                                        handleInputChange(
                                            'routerIp',
                                            e.target.value,
                                        )
                                    }
                                    invalid={!!errors.routerIp}
                                    disabled={loading}
                                    className="w-full"
                                />
                                {errors.routerIp && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.routerIp}
                                    </p>
                                )}
                                <p className="text-xs text-gray-500 mt-1">
                                    The IP address of the Smartbox router
                                </p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    API Port *
                                </label>
                                <Input
                                    type="number"
                                    placeholder="8728"
                                    value={formData.apiPort.toString()}
                                    onChange={(e) =>
                                        handleInputChange(
                                            'apiPort',
                                            e.target.value,
                                        )
                                    }
                                    invalid={!!errors.apiPort}
                                    disabled={loading}
                                    className="w-full"
                                    min="1"
                                    max="65535"
                                />
                                {errors.apiPort && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.apiPort}
                                    </p>
                                )}
                                <p className="text-xs text-gray-500 mt-1">
                                    Port for Smartbox API (default: 8728)
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Connection Test Card (Visual Only) */}
                <Card className="border border-gray-200 dark:border-gray-700">
                    <div className="p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <HiOutlineCog className="text-gray-400 text-lg" />
                            <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                                Connection Test
                            </h3>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                After submitting the form, we&apos;ll test the
                                connection to your Smartbox router to ensure
                                everything is configured correctly.
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                                <span>
                                    Connection test will run automatically
                                </span>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Form Actions */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                    <Button
                        type="button"
                        variant="plain"
                        onClick={resetForm}
                        disabled={loading}
                        className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                    >
                        Reset Form
                    </Button>

                    <div className="flex items-center gap-3">
                        <Button
                            type="submit"
                            variant="solid"
                            loading={loading}
                            disabled={loading}
                            className="min-w-[120px]"
                        >
                            {loading ? 'Adding Vessel...' : 'Add Vessel'}
                        </Button>
                    </div>
                </div>
            </form>

            {/* Success Message Placeholder */}
            {submitted && Object.keys(errors).length === 0 && !loading && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                        <HiOutlineCheckCircle className="text-green-500 text-lg" />
                        <p className="text-green-800 dark:text-green-200 font-medium">
                            Login successful! Processing your request...
                        </p>
                    </div>
                </div>
            )}
        </div>
    )
}