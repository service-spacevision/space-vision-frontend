'use client'

import { useState } from 'react'
import { Button, Dialog, Input, FormItem, FormContainer, toast, Notification } from '@/components/ui'
import { useCreateMikrotikVessel } from '../_api/useMikrotikVessels'
import { useMikrotikVesselsStore } from '../_store'
import { CreateMikrotikVesselRequest } from '../types'
import { HiX } from 'react-icons/hi'

const AddMikrotikVesselModal = () => {
    const { isAddModalOpen, closeAddModal } = useMikrotikVesselsStore()
    const createVesselMutation = useCreateMikrotikVessel()

    const [formData, setFormData] = useState<CreateMikrotikVesselRequest>({
        vesselName: '',
        routerIp: '',
        apiPort: 8728
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {}

        if (!formData.vesselName.trim()) {
            newErrors.vesselName = 'Vessel name is required'
        }

        if (!formData.routerIp.trim()) {
            newErrors.routerIp = 'Router IP is required'
        } else {
            // Basic IP validation
            const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
            if (!ipRegex.test(formData.routerIp)) {
                newErrors.routerIp = 'Please enter a valid IP address'
            }
        }

        if (!formData.apiPort || formData.apiPort < 1 || formData.apiPort > 65535) {
            newErrors.apiPort = 'Port must be between 1 and 65535'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleInputChange = (field: keyof CreateMikrotikVesselRequest, value: string | number) => {
        setFormData(prev => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (errors[field]) {
            const newErrors = { ...errors }
            delete newErrors[field]
            setErrors(newErrors)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        try {
            await createVesselMutation.mutateAsync(formData)
            toast.push(
                <Notification
                    type="success"
                    title="Vessel Created Successfully"
                    closable
                    duration={4000}
                >
                    {formData.vesselName} has been added to the system
                </Notification>
            )
            handleClose()
        } catch (error) {
            toast.push(
                <Notification
                    type="danger"
                    title="Error Creating Vessel"
                    closable
                    duration={4000}
                >
                    {error instanceof Error ? error.message : 'Failed to create Mikrotik vessel'}
                </Notification>
            )
        }
    }

    const handleClose = () => {
        setFormData({
            vesselName: '',
            routerIp: '',
            apiPort: 8728
        })
        setErrors({})
        closeAddModal()
    }

    return (
        <Dialog
            isOpen={isAddModalOpen}
            onClose={handleClose}
            onRequestClose={handleClose}
        >
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Add New Mikrotik Vessel
                </h3>
                <Button
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    variant="plain"
                    size="sm"
                    icon={<HiX />}
                    onClick={handleClose}
                />
            </div>

            <div className="p-6">
                <FormContainer>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <FormItem
                            label="Vessel Name"
                            invalid={!!errors.vesselName}
                            errorMessage={errors.vesselName}
                        >
                            <Input
                                type="text"
                                placeholder="Enter vessel name"
                                value={formData.vesselName}
                                onChange={(e) => handleInputChange('vesselName', e.target.value)}
                                invalid={!!errors.vesselName}
                            />
                        </FormItem>

                        <FormItem
                            label="Router IP Address"
                            invalid={!!errors.routerIp}
                            errorMessage={errors.routerIp}
                        >
                            <Input
                                type="text"
                                placeholder="192.168.1.1"
                                value={formData.routerIp}
                                onChange={(e) => handleInputChange('routerIp', e.target.value)}
                                invalid={!!errors.routerIp}
                            />
                        </FormItem>

                        <FormItem
                            label="API Port"
                            invalid={!!errors.apiPort}
                            errorMessage={errors.apiPort}
                        >
                            <Input
                                type="number"
                                placeholder="8728"
                                value={formData.apiPort}
                                onChange={(e) => handleInputChange('apiPort', parseInt(e.target.value) || 0)}
                                invalid={!!errors.apiPort}
                                min={1}
                                max={65535}
                            />
                        </FormItem>

                        <div className="flex justify-end space-x-3 pt-4">
                            <Button
                                type="button"
                                variant="plain"
                                onClick={handleClose}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="solid"
                                loading={createVesselMutation.isPending}
                            >
                                Create Vessel
                            </Button>
                        </div>
                    </form>
                </FormContainer>
            </div>
        </Dialog>
    )
}

export default AddMikrotikVesselModal