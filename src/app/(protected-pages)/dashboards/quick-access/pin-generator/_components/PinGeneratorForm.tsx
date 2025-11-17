'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Card from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import Radio from '@/components/ui/Radio'
import type { PinGeneratorFormData } from '../types'
import { useAllVessels } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'
import { useMikrotikVessels, useMikrotikProfilesAndServers } from '../_api/usePins'
import { useMemo, useState } from 'react'
import { Select } from '@/components/ui'

const validationSchema = z.object({
    type: z.enum(['mikrotik', 'other'], {
        required_error: 'Type is required',
    }),
    vesselName: z.string().min(1, 'Vessel name is required'),
    vesselId: z.number().optional(),
    kitpNumber: z.string().optional(),
    numberOfPins: z
        .number()
        .min(1, 'Must generate at least 1 PIN')
        .max(50, 'Maximum 50 PINs allowed'),
    accessType: z.enum(['crew', 'system'], {
        required_error: 'Access type is required',
    }),
    profile: z.string().optional(),
    server: z.string().optional(),
    limitBytesTotal: z.number().optional(),
}).refine((data) => {
    // KITP is required only for 'other' type
    if (data.type === 'other' && !data.kitpNumber) {
        return false
    }
    return true
}, {
    message: 'KITP number is required for other type',
    path: ['kitpNumber']
}).refine((data) => {
    // Profile, server, and limit are required for 'mikrotik' type
    if (data.type === 'mikrotik' && (!data.profile || !data.server || !data.limitBytesTotal)) {
        return false
    }
    return true
}, {
    message: 'Profile, server, and data limit are required for Mikrotik type',
    path: ['profile']
})

interface PinGeneratorFormProps {
    onGenerate: (data: PinGeneratorFormData) => Promise<void>
    onTogglePinsList: () => void
    showTable: boolean
    isGenerating: boolean
}

const PinGeneratorForm = ({ onGenerate, onTogglePinsList, showTable, isGenerating }: PinGeneratorFormProps) => {
    const [profilesLoaded, setProfilesLoaded] = useState(false)
    const [loadingProfiles, setLoadingProfiles] = useState(false)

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
            type: 'mikrotik',
            vesselName: '',
            vesselId: undefined,
            kitpNumber: '',
            numberOfPins: 1,
            accessType: 'crew',
            profile: undefined,
            server: undefined,
            limitBytesTotal: undefined,
        }
    })

    // Watch form values
    const selectedType = watch('type')
    const selectedVesselName = watch('vesselName')
    const selectedVesselId = watch('vesselId')

    // API hooks
    const {
        data: vesselsData,
        isLoading: loadingVessels
    } = useAllVessels()

    const {
        data: mikrotikVesselsData,
        isLoading: loadingMikrotikVessels
    } = useMikrotikVessels(selectedType === 'mikrotik')

    // Mikrotik profiles and servers - only fetch when explicitly requested
    const {
        data: profilesAndServersData,
        refetch: refetchProfilesAndServers,
        isFetching: isFetchingProfiles
    } = useMikrotikProfilesAndServers(selectedVesselId, false)

    // Type options
    const typeOptions = [
        { value: 'mikrotik', label: 'Mikrotik' },
        { value: 'other', label: 'Other', isDisabled: true }
    ]

    // Memoized vessel options based on type
    const vesselsOptions = useMemo(() => {
        const defaultOptions = [{ value: 'choose-vessel', label: 'Choose Vessel' }]

        if (selectedType === 'mikrotik') {
            if (!mikrotikVesselsData?.success || !mikrotikVesselsData?.data) {
                return defaultOptions
            }

            return [
                ...defaultOptions,
                ...mikrotikVesselsData.data.map(vessel => ({
                    value: vessel.id.toString(),
                    label: vessel.routerIp 
                        ? `${vessel.vesselName} (${vessel.routerIp})`
                        : vessel.vesselName,
                    vesselName: vessel.vesselName
                }))
            ]
        } else if (selectedType === 'other') {
            if (!vesselsData?.success || !vesselsData?.data) {
                return defaultOptions
            }

            return [
                ...defaultOptions,
                ...vesselsData.data.map(vessel => {
                    let label = vessel.name
                    
                    if (vessel.vesselsKitNumber) {
                        label += ` (${vessel.vesselsKitNumber})`
                    }
                    
                    if (vessel.groupName) {
                        label += ` - ${vessel.groupName}`
                    }
                    
                    return {
                        value: vessel.id.toString(),
                        label,
                        kitpNumber: vessel.vesselsKitNumber,
                        vesselName: vessel.name
                    }
                })
            ]
        }

        return defaultOptions
    }, [selectedType, vesselsData, mikrotikVesselsData])

    // Handle type change
    const handleTypeChange = (selectedOption: { value: string; label: string } | null) => {
        const type = selectedOption?.value as 'mikrotik' | 'other'
        setValue('type', type)
        // Reset vessel selection when type changes
        setValue('vesselName', '')
        setValue('vesselId', undefined)
        setValue('kitpNumber', '')
        // Reset Mikrotik-specific fields
        setValue('profile', undefined)
        setValue('server', undefined)
        setValue('limitBytesTotal', undefined)
        setProfilesLoaded(false)
    }

    // Handle vessel change
    const handleVesselChange = (selectedOption: { value: string; label: string; kitpNumber?: string; vesselName?: string } | null) => {
        const vesselId = selectedOption?.value || ''
        const vesselName = selectedOption?.vesselName || ''

        setValue('vesselName', vesselName)
        // Reset Mikrotik-specific fields when vessel changes
        setValue('profile', undefined)
        setValue('server', undefined)
        setValue('limitBytesTotal', undefined)
        setProfilesLoaded(false)

        if (vesselId && vesselId !== 'choose-vessel') {
            if (selectedType === 'mikrotik') {
                const selectedVessel = mikrotikVesselsData?.data?.find(vessel => vessel.id.toString() === vesselId)
                if (selectedVessel) {
                    setValue('vesselId', selectedVessel.id)
                }
            } else if (selectedType === 'other') {
                const selectedVessel = vesselsData?.data?.find(vessel => vessel.id.toString() === vesselId)
                if (selectedVessel) {
                    setValue('vesselId', selectedVessel.id)
                    setValue('kitpNumber', selectedVessel.vesselsKitNumber)
                }
            }
        } else {
            setValue('vesselId', undefined)
            setValue('kitpNumber', '')
        }
    }

    // Handle load profiles
    const handleLoadProfiles = async () => {
        if (!selectedVesselId) {
            return
        }
        
        setLoadingProfiles(true)
        try {
            await refetchProfilesAndServers()
            setProfilesLoaded(true)
        } catch (error) {
            console.error('Error loading profiles:', error)
        } finally {
            setLoadingProfiles(false)
        }
    }

    const onSubmit = async (data: PinGeneratorFormData) => {
        await onGenerate(data)
        reset()
        setProfilesLoaded(false)
    }

    const isLoadingVessels = selectedType === 'mikrotik' ? loadingMikrotikVessels : loadingVessels

    // Profile options
    const profileOptions = useMemo(() => {
        if (!profilesAndServersData?.success || !profilesAndServersData?.data?.profiles) {
            return []
        }
        return profilesAndServersData.data.profiles.map(profile => ({
            value: profile.name,
            label: profile.name
        }))
    }, [profilesAndServersData])

    // Server options
    const serverOptions = useMemo(() => {
        if (!profilesAndServersData?.success || !profilesAndServersData?.data?.servers) {
            return []
        }
        return profilesAndServersData.data.servers.map(server => ({
            value: server.name,
            label: server.name
        }))
    }, [profilesAndServersData])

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
                {/* Access Type Selection */}
                <FormItem
                    label="Access Type"
                    invalid={Boolean(errors.accessType)}
                    errorMessage={errors.accessType?.message}
                >
                    <Controller
                        name="accessType"
                        control={control}
                        render={({ field }) => (
                            <div className="flex gap-4">
                                <Radio
                                    value="crew"
                                    checked={field.value === 'crew'}
                                    onChange={() => field.onChange('crew')}
                                    className="cursor-pointer"
                                >
                                    <span className="flex items-center gap-2">
                                        <span>👥</span>
                                        <span>Crew</span>
                                    </span>
                                </Radio>
                                <Radio
                                    value="system"
                                    checked={field.value === 'system'}
                                    onChange={() => field.onChange('system')}
                                    className="cursor-pointer"
                                >
                                    <span className="flex items-center gap-2">
                                        <span>⚙️</span>
                                        <span>System</span>
                                    </span>
                                </Radio>
                            </div>
                        )}
                    />
                </FormItem>

                {/* Type Selection */}
                <FormItem
                    label="Type"
                    invalid={Boolean(errors.type)}
                    errorMessage={errors.type?.message}
                >
                    <Controller
                        name="type"
                        control={control}
                        render={({ field }) => {
                            const selectedOption = typeOptions.find(option => option.value === field.value)
                            return (
                                <Select
                                    instanceId="type-select"
                                    value={selectedOption}
                                    onChange={handleTypeChange}
                                    options={typeOptions}
                                    placeholder="Select type"
                                />
                            )
                        }}
                    />
                </FormItem>

                {/* Vessel Selection */}
                <FormItem
                    label="Vessel Name"
                    invalid={Boolean(errors.vesselName)}
                    errorMessage={errors.vesselName?.message}
                >
                    <Controller
                        name="vesselName"
                        control={control}
                        render={({ field }) => {
                            // Only try to find a vessel if field.value is not empty
                            const selectedVessel = field.value && field.value !== '' 
                                ? (selectedType === 'mikrotik' 
                                    ? mikrotikVesselsData?.data?.find(vessel => vessel.vesselName === field.value)
                                    : vesselsData?.data?.find(vessel => vessel.name === field.value))
                                : null
                            
                            const selectedOption = selectedVessel
                                ? vesselsOptions.find(option => option.value === selectedVessel.id.toString())
                                : vesselsOptions.find(option => option.value === 'choose-vessel')

                            return (
                                <Select
                                    instanceId="vessel-select"
                                    value={selectedOption}
                                    onChange={handleVesselChange}
                                    options={vesselsOptions}
                                    placeholder={isLoadingVessels ? "Loading vessels..." : "Select vessel"}
                                    isDisabled={isLoadingVessels}
                                />
                            )
                        }}
                    />
                </FormItem>

                {/* Mikrotik-specific fields */}
                {selectedType === 'mikrotik' && selectedVesselId && (
                    <>
                        {/* Load Profiles Button - Always visible */}
                        <FormItem label=" ">
                            <Button
                                type="button"
                                variant="solid"
                                block
                                onClick={handleLoadProfiles}
                                loading={isFetchingProfiles || loadingProfiles}
                                disabled={isFetchingProfiles || loadingProfiles}
                                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium py-2.5 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                {isFetchingProfiles || loadingProfiles ? 'Loading...' : '📡 Load Profiles Under Vessel'}
                            </Button>
                        </FormItem>

                        {/* Profile Selection */}
                        {profilesLoaded && profileOptions.length > 0 && (
                            <FormItem
                                label="Profile"
                                invalid={Boolean(errors.profile)}
                                errorMessage={errors.profile?.message}
                            >
                                <Controller
                                    name="profile"
                                    control={control}
                                    render={({ field }) => {
                                        const selectedOption = field.value
                                            ? profileOptions.find(option => option.value === field.value)
                                            : null
                                        return (
                                            <Select
                                                instanceId="profile-select"
                                                value={selectedOption}
                                                onChange={(option) => field.onChange(option?.value)}
                                                options={profileOptions}
                                                placeholder="Select profile"
                                            />
                                        )
                                    }}
                                />
                            </FormItem>
                        )}

                        {/* Server Selection */}
                        {profilesLoaded && serverOptions.length > 0 && (
                            <FormItem
                                label="Server"
                                invalid={Boolean(errors.server)}
                                errorMessage={errors.server?.message}
                            >
                                <Controller
                                    name="server"
                                    control={control}
                                    render={({ field }) => {
                                        const selectedOption = field.value
                                            ? serverOptions.find(option => option.value === field.value)
                                            : null
                                        return (
                                            <Select
                                                instanceId="server-select"
                                                value={selectedOption}
                                                onChange={(option) => field.onChange(option?.value)}
                                                options={serverOptions}
                                                placeholder="Select server"
                                            />
                                        )
                                    }}
                                />
                            </FormItem>
                        )}

                        {/* Data Limit in GB */}
                        {profilesLoaded && (
                            <FormItem
                                label="Data Limit (GB)"
                                invalid={Boolean(errors.limitBytesTotal)}
                                errorMessage={errors.limitBytesTotal?.message}
                            >
                                <Controller
                                    name="limitBytesTotal"
                                    control={control}
                                    render={({ field }) => (
                                        <div className="relative">
                                            <Input
                                                {...field}
                                                type="number"
                                                min="0.1"
                                                step="0.1"
                                                placeholder="e.g., 5"
                                                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                                                onChange={(e) => field.onChange(Number(e.target.value))}
                                            />
                                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 font-medium">
                                                GB
                                            </div>
                                        </div>
                                    )}
                                />
                            </FormItem>
                        )}
                    </>
                )}

                {/* KITP Number - Only show for 'other' type */}
                {selectedType === 'other' && (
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
                                            className={`transition-all duration-200 focus:ring-2 focus:ring-blue-500 ${
                                                isAutoFilled ? 'bg-blue-50 border-blue-200 text-blue-800 cursor-not-allowed' : ''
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
                )}

                {/* Number of PINs */}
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
                        onClick={onTogglePinsList}
                        className="text-gray-600 hover:text-gray-800 hover:bg-gray-50 border border-gray-200 py-3 transition-all duration-200"
                    >
                        {showTable ? '📋 Hide Pins List' : '📋 Show All Pins'}
                    </Button>
                </div>
            </Form>
        </Card>
    )
}

export default PinGeneratorForm
