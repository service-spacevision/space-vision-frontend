'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Switcher from '@/components/ui/Switcher'
import { HiOutlinePlus } from 'react-icons/hi'
import type { AddVesselFormData } from '../types'
import { useAllVesselGroups } from '../../group-overview/_api/useGroup'
import SubscriptionPlanInput from './SubscriptionPlanInput'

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



export default function AddVesselModal({
    isOpen,
    onClose,
    onSubmit,
    loading = false
}: AddVesselModalProps) {
    const [formData, setFormData] = useState<AddVesselFormData>({
        vesselsKitNumber: "",
        name: "",
        subscriptionPlan: "",
        groupId: 1,
        isActive: true,
        deviceId: "",
        apiPort: 1,
        routerIp: "",
        isMikrotik: false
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
        setFormData(prev => {
            if (field === 'groupId') {
                return { ...prev, [field]: value === 'choose-group' ? 0 : parseInt(value) || 0 }
            }
            if (field === 'apiPort') {
                // Allow empty string or numeric input
                const numValue = value === '' ? 0 : parseInt(value) || 0
                return { ...prev, [field]: numValue }
            }
            if (field === 'isActive' || field === 'isMikrotik') {
                return { ...prev, [field]: value === 'true' }
            }
            return { ...prev, [field]: value }
        })
        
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
        }
        
        if (!formData.subscriptionPlan) {
            newErrors.subscriptionPlan = 'Subscription plan is required'
        } else {
            // Verify format follows the pattern like "500 GB" or "1 TB" - numeric value followed by unit
            const validPlanFormat = /^[\d.]+\s*[A-Za-z]+$/i.test(formData.subscriptionPlan)
            if (!validPlanFormat) {
                newErrors.subscriptionPlan = 'Invalid format. Please enter a number followed by GB, TB, etc.'
            }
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
            // Prepare data with apiPort as number
            const submitData: AddVesselFormData = {
                ...formData,
                apiPort: formData.apiPort || 1 // Default to 1 if empty
            }
            onSubmit(submitData)
            // Reset form on successful submission
            setFormData({
                name: '',
                vesselsKitNumber: '',
                subscriptionPlan: '',
                groupId: 0,
                isActive: true,
                deviceId: '',
                apiPort: 1,
                routerIp: '',
                isMikrotik: false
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
            isActive: true,
            deviceId: '',
            apiPort: 1,
            routerIp: '',
            isMikrotik: false
        })
        setErrors({})
        onClose()
    }

    const handleGroupChange = (option: GroupOption | null) => {
        handleInputChange('groupId', option?.value || '')
    }

    const handlePlanChange = (value: string) => {
        handleInputChange('subscriptionPlan', value)
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            onClose={handleClose}
            width={800}
            closable={!loading}
        >
            <div className="flex flex-col max-h-[85vh]">
                {/* Header */}
                <div className="flex items-center gap-3 p-6 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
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

                {/* Form - Scrollable Content */}
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                    <div className="flex-1 overflow-y-auto p-6">
                        <div className="grid grid-cols-2 gap-4">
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
                                    placeholder="Enter KITP number"
                                    value={formData.vesselsKitNumber}
                                    onChange={(e) => handleInputChange('vesselsKitNumber', e.target.value.toUpperCase())}
                                    invalid={!!errors.vesselsKitNumber}
                                    disabled={loading}
                                />
                                {errors.vesselsKitNumber && (
                                    <p className="text-red-500 text-xs mt-1">{errors.vesselsKitNumber}</p>
                                )}
                            </div>

                            {/* Subscription Plan */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Subscription Plan *
                                </label>
                                <SubscriptionPlanInput
                                    value={formData.subscriptionPlan}
                                    onChange={handlePlanChange}
                                    disabled={loading}
                                    invalid={!!errors.subscriptionPlan}
                                    errorMessage={errors.subscriptionPlan}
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
                                    menuPosition="fixed"
                                    menuPlacement="auto"
                                    menuPortalTarget={typeof document !== 'undefined' ? document.body : undefined}
                                    styles={{
                                        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                        menu: (base) => ({ ...base, zIndex: 9999 })
                                    }}
                                />
                                {errors.groupId && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.groupId}
                                    </p>
                                )}
                            </div>

                            {/* Device ID */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Device ID
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Enter device ID"
                                    value={formData.deviceId}
                                    onChange={(e) => handleInputChange('deviceId', e.target.value)}
                                    disabled={loading}
                                />
                            </div>

                            {/* Router IP */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                    Router IP
                                </label>
                                <Input
                                    type="text"
                                    placeholder="Enter router IP (optional)"
                                    value={formData.routerIp}
                                    onChange={(e) => handleInputChange('routerIp', e.target.value)}
                                    disabled={loading}
                                />
                            </div>

                            {/* Is Mikrotik Switch */}
                            <div className="col-span-2">
                                <label className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Mikrotik Router
                                    </span>
                                    <Switcher
                                        checked={formData.isMikrotik}
                                        onChange={(checked) => handleInputChange('isMikrotik', checked ? 'true' : 'false')}
                                        disabled={loading}
                                    />
                                </label>
                            </div>

                            {/* API Port - Only show if isMikrotik is true */}
                            {formData.isMikrotik && (
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        API Port *
                                    </label>
                                    <Input
                                        type="text"
                                        placeholder="Enter API port"
                                        value={formData.apiPort === 0 ? '' : formData.apiPort.toString()}
                                        onChange={(e) => handleInputChange('apiPort', e.target.value)}
                                        disabled={loading}
                                    />
                                </div>
                            )}

                            {/* Is Active Switch */}
                            <div className="col-span-2">
                                <label className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Active Status
                                    </span>
                                    <Switcher
                                        checked={formData.isActive}
                                        onChange={(checked) => handleInputChange('isActive', checked ? 'true' : 'false')}
                                        disabled={loading}
                                    />
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Actions - Fixed Footer */}
                    <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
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
