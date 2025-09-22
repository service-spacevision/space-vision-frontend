'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { HiOutlinePlus } from 'react-icons/hi'
import type { AddVesselFormData } from '../types'
import { useAllVesselGroups } from '../../group-overview/_api/useGroup'

interface AddVesselModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: AddVesselFormData) => void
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

export default function AddVesselModal({
    isOpen,
    onClose,
    onSubmit,
    loading = false
}: AddVesselModalProps) {
    const [formData, setFormData] = useState<AddVesselFormData>({
        "vesselsKitNumber": "",
        "name": "",
        "subscriptionPlan": "",
        "groupId": 1,
        "deviceId": ""
    })

    const {
        data: groupsData,
        isLoading: loadingGroups
    } = useAllVesselGroups()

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

    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleInputChange = (field: keyof AddVesselFormData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: field === 'groupId' ? (value === 'choose-group' ? 0 : parseInt(value) || 0) : value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev }
                delete newErrors[field]
                return newErrors
            })
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {}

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

        if (!formData.groupId || formData.groupId === 0) {
            newErrors.groupId = 'Group is required'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        
        if (validateForm()) {
            onSubmit(formData)
            // Reset form on successful submission
            setFormData({
                name: '',
                vesselsKitNumber: '',
                subscriptionPlan: '',
                groupId: 0,
                deviceId: ''
            })
            setErrors({})
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setFormData({
            name: '',
            vesselsKitNumber: '',
            subscriptionPlan: '',
            groupId: 0,
            deviceId: ''
        })
        setErrors({})
        onClose()
    }

    const handleGroupChange = (option: GroupOption | null) => {
        handleInputChange('groupId', option?.value || '')
    }

    const handlePlanChange = (option: PlanOption | null) => {
        handleInputChange('subscriptionPlan', option?.value || '')
    }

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
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <HiOutlinePlus className="text-primary text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Add New Vessel
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new vessel to your fleet management system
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
                            <p className="text-red-500 text-xs mt-1">
                                {errors.groupId}
                            </p>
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
                            type="submit"
                            variant="solid"
                            loading={loading}
                            disabled={loading}
                        >
                            {loading ? 'Adding Vessel...' : 'Add Vessel'}
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}
