'use client'

import { useMemo, useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { HiOutlinePencil } from 'react-icons/hi'
import type { Vessel, UpdateVesselFormData } from '../types'
import { useAllVesselGroups } from '../../group-overview/_api/useGroup'

interface EditVesselModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: UpdateVesselFormData) => void
    vessel: Vessel | null
    loading?: boolean
}

type GroupOption = {
    value: string
    label: string
}

type PlanOption = {
    value: string
    label: string
}

const mockPlans: PlanOption[] = [
    { value: 'basic', label: 'Basic Plan - 100GB' },
    { value: 'standard', label: 'Standard Plan - 500GB' },
    { value: 'premium', label: 'Premium Plan - 1TB' },
    { value: 'unlimited', label: 'Unlimited Plan' },
]

export default function EditVesselModal({
    isOpen,
    onClose,
    onSubmit,
    vessel,
    loading = false
}: EditVesselModalProps) {
    const [formData, setFormData] = useState<UpdateVesselFormData>({
        vesselsKitNumber: '',
        name: '',
        subscriptionPlan: '',
        groupId: 1,
        deviceId: ''
    })

    const {
        data: groupsData,
        isLoading: loadingGroups
    } = useAllVesselGroups()

    // Initialize form data when vessel changes
    useEffect(() => {
        if (vessel && isOpen) {
            setFormData({
                vesselsKitNumber: vessel.vesselsKitNumber || '',
                name: vessel.name || '',
                subscriptionPlan: vessel.subscriptionPlan || '',
                groupId: vessel.groupId || 1,
                deviceId: vessel.deviceId?.toString() || ''
            })
        }
    }, [vessel, isOpen])

    // Memoized group options
    const groupOptions = useMemo(() => {
        const defaultOptions = [{ value: 'choose-group', label: 'Choose Group' }]

        if (!groupsData?.success || !groupsData?.data) {
            return defaultOptions
        }

        const options = [
            ...defaultOptions,
            ...groupsData.data.map(group => ({
                value: group.id.toString(),
                label: group.groupName
            }))
        ]

        return options
    }, [groupsData])

    const [errors, setErrors] = useState<Partial<UpdateVesselFormData>>({})

    const handleInputChange = (field: keyof UpdateVesselFormData, value: string | number) => {
        setFormData((prev: UpdateVesselFormData) => ({
            ...prev,
            [field]: value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors((prev: Partial<UpdateVesselFormData>) => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Partial<UpdateVesselFormData> = {}

        if (!formData.name.trim()) {
            newErrors.name = 'Vessel name is required'
        }

        if (!formData.vesselsKitNumber.trim()) {
            newErrors.vesselsKitNumber = 'KITP number is required'
        } else if (!/^[A-Z0-9]{6,12}$/.test(formData.vesselsKitNumber.trim())) {
            newErrors.vesselsKitNumber = 'KITP number must be 6-12 alphanumeric characters'
        }

        if (!formData.subscriptionPlan) {
            newErrors.subscriptionPlan = 'Subscription plan is required'
        }

        if (!formData.groupId) {
            newErrors.groupId = 0 // or use undefined to indicate error
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            onSubmit(formData)
        }
    }

    const handleClose = () => {
        setErrors({})
        onClose()
    }

    const handleGroupChange = (option: GroupOption | null) => {
        handleInputChange('groupId', Number(option?.value) || 1)
    }

    const handlePlanChange = (option: PlanOption | null) => {
        handleInputChange('subscriptionPlan', option?.value || '')
    }

    if (!vessel) return null

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={600}
            closable={!loading}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <HiOutlinePencil className="text-blue-600 dark:text-blue-400 text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Edit Vessel
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Update vessel details in your fleet management system
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Vessel Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Vessel Name *
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter vessel name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            invalid={!!errors.name}
                            disabled={loading}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                        )}
                    </div>

                    {/* KITP Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            KITP Number *
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter KITP number (e.g., KIT123ABC)"
                            value={formData.vesselsKitNumber}
                            onChange={(e) => handleInputChange('vesselsKitNumber', e.target.value.toUpperCase())}
                            invalid={!!errors.vesselsKitNumber}
                            disabled={loading}
                        />
                        {errors.vesselsKitNumber && (
                            <p className="text-red-500 text-xs mt-1">{errors.vesselsKitNumber}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-1">
                            6-12 alphanumeric characters
                        </p>
                    </div>

                    {/* Subscription Plan */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Subscription Plan *
                        </label>
                        <Select<PlanOption>
                            placeholder="Select subscription plan"
                            options={mockPlans}
                            value={mockPlans.filter(plan => plan.value === formData.subscriptionPlan)}
                            onChange={handlePlanChange}
                            isDisabled={loading}
                        />
                        {errors.subscriptionPlan && (
                            <p className="text-red-500 text-xs mt-1">{errors.subscriptionPlan}</p>
                        )}
                    </div>

                    {/* Group */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Group *
                        </label>
                        <Select<GroupOption>
                            placeholder={loadingGroups ? 'Loading groups...' : 'Select group'}
                            options={groupOptions}
                            value={groupOptions.filter(group => group.value === formData.groupId.toString())}
                            onChange={handleGroupChange}
                            isDisabled={loading || loadingGroups}
                        />
                        {errors.groupId && (
                            <p className="text-red-500 text-xs mt-1">Group is required</p>
                        )}
                    </div>

                    {/* Device ID */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Device ID
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter device ID (optional)"
                            value={formData.deviceId}
                            onChange={(e) => handleInputChange('deviceId', e.target.value)}
                            disabled={loading}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Optional device identifier
                        </p>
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
                            type="submit"
                            variant="solid"
                            loading={loading}
                            disabled={loading}
                        >
                            {loading ? 'Updating Vessel...' : 'Update Vessel'}
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}