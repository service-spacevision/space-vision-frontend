'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import type { PinGeneratorFormData } from '../types'

const validationSchema = z.object({
    vesselName: z.string().min(1, 'Vessel name is required'),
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
        reset
    } = useForm<PinGeneratorFormData>({
        resolver: zodResolver(validationSchema),
        defaultValues: {
            vesselName: '',
            kitpNumber: '',
            numberOfPins: 1
        }
    })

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
                        render={({ field }) => (
                            <Input
                                {...field}
                                placeholder="e.g., Vessel Name: Vessel1"
                                autoComplete="off"
                                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                            />
                        )}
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
                        render={({ field }) => (
                            <Input
                                {...field}
                                placeholder="e.g., KITP18498164"
                                autoComplete="off"
                                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                            />
                        )}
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
                                    type="number"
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
