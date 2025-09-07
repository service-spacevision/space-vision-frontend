'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { HiOutlinePlus } from 'react-icons/hi'
import type { AddVesselFormData } from '../types'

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

// Mock data - in real app, these would come from API or props
const mockGroups: GroupOption[] = [
    { value: 'al-mabrouk', label: 'Al Mabrouk' },
    { value: 'mediterranean-fleet', label: 'Mediterranean Fleet' },
    { value: 'atlantic-group', label: 'Atlantic Group' },
    { value: 'pacific-vessels', label: 'Pacific Vessels' },
]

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
        vesselName: '',
        kitpNumber: '',
        subscriptionPlan: '',
        group: ''
    })

    const [errors, setErrors] = useState<Partial<AddVesselFormData>>({})

    const handleInputChange = (field: keyof AddVesselFormData, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
        
        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({
                ...prev,
                [field]: undefined
            }))
        }
    }

    const validateForm = (): boolean => {
        const newErrors: Partial<AddVesselFormData> = {}

        if (!formData.vesselName.trim()) {
            newErrors.vesselName = 'Vessel name is required'
        }

        if (!formData.kitpNumber.trim()) {
            newErrors.kitpNumber = 'KITP number is required'
        } else if (!/^[A-Z0-9]{6,12}$/.test(formData.kitpNumber.trim())) {
            newErrors.kitpNumber = 'KITP number must be 6-12 alphanumeric characters'
        }

        if (!formData.subscriptionPlan) {
            newErrors.subscriptionPlan = 'Subscription plan is required'
        }

        if (!formData.group) {
            newErrors.group = 'Group is required'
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
                vesselName: '',
                kitpNumber: '',
                subscriptionPlan: '',
                group: ''
            })
            setErrors({})
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setFormData({
            vesselName: '',
            kitpNumber: '',
            subscriptionPlan: '',
            group: ''
        })
        setErrors({})
        onClose()
    }

    const handleGroupChange = (option: GroupOption | null) => {
        handleInputChange('group', option?.value || '')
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
                            value={formData.vesselName}
                            onChange={(e) => handleInputChange('vesselName', e.target.value)}
                            invalid={!!errors.vesselName}
                            disabled={loading}
                        />
                        {errors.vesselName && (
                            <p className="text-red-500 text-xs mt-1">{errors.vesselName}</p>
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
                            value={formData.kitpNumber}
                            onChange={(e) => handleInputChange('kitpNumber', e.target.value.toUpperCase())}
                            invalid={!!errors.kitpNumber}
                            disabled={loading}
                        />
                        {errors.kitpNumber && (
                            <p className="text-red-500 text-xs mt-1">{errors.kitpNumber}</p>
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
                            placeholder="Select group"
                            options={mockGroups}
                            value={mockGroups.filter(group => group.value === formData.group)}
                            onChange={handleGroupChange}
                            isDisabled={loading}
                        />
                        {errors.group && (
                            <p className="text-red-500 text-xs mt-1">{errors.group}</p>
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
