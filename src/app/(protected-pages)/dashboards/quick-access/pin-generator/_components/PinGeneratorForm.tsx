'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import type { PinGeneratorFormData } from '../types'
import { useAllVessels } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'
import { useMemo } from 'react'
import { Select } from '@/components/ui'

const validationSchema = z.object({
    vesselName: z.string().min(1, 'Vessel name is required'),
    vesselId: z.number().optional(),
    kitpNumber: z.string().min(1, 'KITP number is required'),
    numberOfPins: z
        .number()
        .min(1, 'Must generate at least 1 PIN')
        .max(50, 'Maximum 50 PINs allowed')
})

interface PinGeneratorFormProps {
    onGenerate: (data: PinGeneratorFormData) => Promise<void>
    onViewAllPins: () => void
    isGenerating: boolean
}

const PinGeneratorForm = ({ onGenerate, onViewAllPins, isGenerating }: PinGeneratorFormProps) => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        setValue,
        watch
    } = useForm<PinGeneratorFormData>({
        resolver: zodResolver(validationSchema),
        defaultValues: {
            vesselName: '',
            vesselId: undefined,
            kitpNumber: '',
            numberOfPins: 1
        }
    })

    // Watch vessel selection to auto-fill KITP
    const selectedVesselName = watch('vesselName')

    const {
        data: vesselsData,
        isLoading: loadingVessels
    } = useAllVessels()

    // Memoized vessel options
    const vesselsOptions = useMemo(() => {
        const defaultOptions = [{ value: 'choose-vessel', label: 'Choose Vessel' }]

        if (!vesselsData?.success || !vesselsData?.data) {
            return defaultOptions
        }

        const options = [
            ...defaultOptions,
            ...vesselsData.data.map(vessel => ({
                value: vessel.id.toString(), // Use vessel ID as unique identifier
                label: `${vessel.name} (${vessel.vesselsKitNumber}) - ${vessel.groupName}`,
                kitpNumber: vessel.vesselsKitNumber,
                vesselName: vessel.name
            }))
        ]

        return options
    }, [vesselsData])

    // Auto-fill KITP when vessel is selected
    const handleVesselChange = (selectedOption: { value: string; label: string; kitpNumber?: string; vesselName?: string } | null) => {
        const vesselId = selectedOption?.value || ''
        const vesselName = selectedOption?.vesselName || ''

        setValue('vesselName', vesselName) // Store vessel name for form submission

        if (vesselId && vesselId !== 'choose-vessel') {
            const selectedVessel = vesselsData?.data?.find(vessel => vessel.id.toString() === vesselId)
            if (selectedVessel) {
                setValue('vesselId', selectedVessel.id) // Store vessel ID
                setValue('kitpNumber', selectedVessel.vesselsKitNumber)
            }
        } else {
            setValue('vesselId', undefined)
            setValue('kitpNumber', '')
        }
    }

    const onSubmit = async (data: PinGeneratorFormData) => {
        await onGenerate(data)
        reset()
    }

    return (
        <Card className="h-fit sticky top-6">
            <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                    <div className="bg-blue-100 p-2 rounded-lg">
                        🔐
                    </div>
                    PIN Generator
                </h2>
                <p className="text-gray-600">Generate secure PINs for vessel access</p>
            </div>

            <Form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <FormItem
                    label="Vessel Name"
                    invalid={Boolean(errors.vesselName)}
                    errorMessage={errors.vesselName?.message}
                >
                    <Controller
                        name="vesselName"
                        control={control}
                        render={({ field }) => {
                            // Find the currently selected vessel by name to get its ID for the select
                            const selectedVessel = vesselsData?.data?.find(vessel => vessel.name === field.value)
                            const selectedOption = selectedVessel
                                ? vesselsOptions.find(option => option.value === selectedVessel.id.toString())
                                : vesselsOptions.find(option => option.value === 'choose-vessel')

                            return (
                                <Select
                                    instanceId="vessel-select"
                                    value={selectedOption}
                                    onChange={handleVesselChange}
                                    options={vesselsOptions}
                                    placeholder={loadingVessels ? "Loading vessels..." : "Select vessel"}
                                    isDisabled={loadingVessels}
                                />
                            )
                        }}
                    />
                </FormItem>

                <FormItem
                    label="KITP Number"
                    invalid={Boolean(errors.kitpNumber)}
                    errorMessage={errors.kitpNumber?.message}
                >
                    <Controller
                        name="kitpNumber"
                        control={control}
                        render={({ field }) => {
                            const isAutoFilled = Boolean(selectedVesselName && selectedVesselName !== 'choose-vessel')
                            return (
                                <div className="relative">
                                    <Input
                                        {...field}
                                        placeholder={isAutoFilled ? "Auto-filled from vessel" : "e.g., KITP18498164"}
                                        autoComplete="off"
                                        readOnly={isAutoFilled}
                                        className={`transition-all duration-200 focus:ring-2 focus:ring-blue-500 ${isAutoFilled ? 'bg-blue-50 border-blue-200 text-blue-800 cursor-not-allowed' : ''
                                            }`}
                                    />
                                    {isAutoFilled && (
                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded">
                                            ✓ Auto-filled
                                        </div>
                                    )}
                                    {!isAutoFilled && (
                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
                                            Select vessel first
                                        </div>
                                    )}
                                </div>
                            )
                        }}
                    />
                </FormItem>

                <FormItem
                    label="Number of PINs to Generate"
                    invalid={Boolean(errors.numberOfPins)}
                    errorMessage={errors.numberOfPins?.message}
                >
                    <Controller
                        name="numberOfPins"
                        control={control}
                        render={({ field }) => (
                            <div className="relative">
                                <Input
                                    {...field}
                                    type="text"
                                    min="1"
                                    max="50"
                                    placeholder="1-50"
                                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                />
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
                                    Max: 50
                                </div>
                            </div>
                        )}
                    />
                </FormItem>

                <div className="flex flex-col gap-3 mt-8 pt-6 border-t border-gray-100">
                    <Button
                        type="submit"
                        variant="solid"
                        block
                        loading={isSubmitting || isGenerating}
                        disabled={isGenerating}
                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-3 shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                        {isGenerating ? 'Generating...' : '🔑 Generate PINs'}
                    </Button>

                    <Button
                        type="button"
                        variant="plain"
                        block
                        onClick={onViewAllPins}
                        className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 border border-gray-200 py-3 transition-all duration-200"
                    >
                        📋 View All PINs
                    </Button>
                </div>
            </Form>
        </Card>
    )
}

export default PinGeneratorForm
