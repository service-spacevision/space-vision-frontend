'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { FormItem, Form } from '@/components/ui/Form'
import Radio from '@/components/ui/Radio'
import type { PinGeneratorFormData } from '../types'
import { useAllVessels } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'
import { useMikrotikVessels, useMikrotikProfilesAndServers } from '../_api/usePins'
import { useMemo, useState, useEffect } from 'react'
import { Select } from '@/components/ui'

const validationSchema = z.object({
    type: z.enum(['mikrotik', 'other'], {
        required_error: 'Type is required',
    }),
    vesselName: z.string().min(1, 'Vessel name is required'),
    vesselId: z.number().optional(),
    kitpNumber: z.string().optional(),
    numberOfPins: z
        .string()
        .min(1, 'Number of PINs is required')
        .refine((val) => {
            if (val === '') return true // Allow empty for .min() to handle
            const num = Number(val)
            return !isNaN(num) && num > 0
        }, {
            message: 'Please enter a valid number',
        })
        .refine((val) => {
            if (val === '') return true
            const num = Number(val)
            return Number.isInteger(num)
        }, {
            message: 'Number must be a whole number',
        })
        .refine((val) => {
            if (val === '') return true
            const num = Number(val)
            return num >= 1 && num <= 50
        }, {
            message: 'Cannot generate more than 50 PINs at a time',
        }),
    accessType: z.enum(['crew', 'system'], {
        required_error: 'Access type is required',
    }),
    profile: z.string().optional(),
    server: z.string().optional(),
    limitBytesTotal: z
        .string()
        .optional()
        .refine((val) => !val || (!isNaN(Number(val)) && Number(val) > 0), {
            message: 'Please enter a valid number greater than 0',
        }),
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
    onTogglePinsList?: () => void
    showTable?: boolean
    isGenerating: boolean
}

const PinGeneratorForm = ({ onGenerate, isGenerating }: PinGeneratorFormProps) => {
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
            numberOfPins: '',
            accessType: 'crew',
            profile: undefined,
            server: undefined,
            limitBytesTotal: '',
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
        setValue('limitBytesTotal', '')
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
        setValue('limitBytesTotal', '')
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

    // Handle refresh profiles
    const handleRefreshProfiles = async () => {
        setProfilesLoaded(false)
        // Reset the form fields
        setValue('profile', undefined)
        setValue('server', undefined)
        setValue('limitBytesTotal', '')
        // Reload profiles
        await handleLoadProfiles()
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

    // Reset profiles when vessel changes
    useEffect(() => {
        if (profilesLoaded) {
            setProfilesLoaded(false)
            setValue('profile', undefined)
            setValue('server', undefined)
            setValue('limitBytesTotal', '')
        }
    }, [selectedVesselId]) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div>
            <Form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Two-column layout for form fields */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-5 bg-gray-50 p-5 rounded-xl border border-gray-200">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                            <h3 className="font-semibold text-gray-700 text-lg">Basic Information</h3>
                        </div>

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
                                    <div className="flex gap-3">
                                        <label className={`flex-1 cursor-pointer transition-all duration-200 ${
                                            field.value === 'crew' 
                                                ? 'ring-2 ring-blue-500 bg-blue-50' 
                                                : 'hover:bg-gray-100'
                                        } border-2 border-gray-200 rounded-lg p-3`}>
                                            <Radio
                                                value="crew"
                                                checked={field.value === 'crew'}
                                                onChange={() => field.onChange('crew')}
                                                className="cursor-pointer"
                                            >
                                                <span className="flex items-center gap-2 font-medium">
                                                    <span className="text-xl">👥</span>
                                                    <span>Crew</span>
                                                </span>
                                            </Radio>
                                        </label>
                                        {/* <label className={`flex-1 opacity-50 cursor-not-allowed border-2 border-gray-200 rounded-lg p-3 bg-gray-100`}>
                                            <Radio
                                                value="system"
                                                checked={field.value === 'system'}
                                                onChange={() => field.onChange('system')}
                                                className="cursor-not-allowed"
                                                disabled
                                            >
                                                <span className="flex items-center gap-2 font-medium">
                                                    <span className="text-xl">⚙️</span>
                                                    <span>System</span>
                                                </span>
                                            </Radio>
                                        </label> */}
                                    </div>
                                )}
                            />
                        </FormItem>

                        {/* Type Selection */}
                        <FormItem
                            label="Type"
                            invalid={Boolean(errors.type)}
                            errorMessage={errors.type?.message}
                            className="border-2 border-blue-200 rounded-lg p-4 bg-white"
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
                                            className="text-base"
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
                            className="border-2 border-blue-200 rounded-lg p-4 bg-white"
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
                                            className="text-base"
                                        />
                                    )
                                }}
                            />
                        </FormItem>

                        {/* Number of PINs */}
                        <FormItem
                            label="Number of PINs to Generate"
                            invalid={Boolean(errors.numberOfPins)}
                            errorMessage={errors.numberOfPins?.message}
                            className="border-2 border-blue-200 rounded-lg p-4 bg-white"
                        >
                            <Controller
                                name="numberOfPins"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        {...field}
                                        type="text"
                                        inputMode="numeric"
                                        placeholder="Enter number"
                                        className="transition-all duration-200 focus:ring-2 focus:ring-blue-500 text-base"
                                        onChange={(e) => {
                                            const value = e.target.value
                                            // Only allow digits
                                            if (value === '' || /^\d+$/.test(value)) {
                                                field.onChange(value)
                                            }
                                        }}
                                    />
                                )}
                            />
                        </FormItem>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-5 bg-gradient-to-br from-purple-50 to-indigo-50 p-5 rounded-xl border border-purple-200">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="h-8 w-1 bg-gradient-to-b from-purple-500 to-indigo-600 rounded-full"></div>
                            <h3 className="font-semibold text-gray-700 text-lg">Configuration</h3>
                        </div>

                        {/* Mikrotik-specific fields */}
                        {selectedType === 'mikrotik' && selectedVesselId ? (
                            <>
                                {/* Load Profiles Button - Always visible */}
                                <div className="bg-white rounded-lg p-4 border border-purple-200 shadow-sm">
                                    <p className="text-sm text-gray-600 mb-3 flex items-center gap-2">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                        </svg>
                                        Load profiles and servers from the selected vessel
                                    </p>
                                    
                                    {!profilesLoaded ? (
                                        <div className="space-y-2">
                                            <Button
                                                type="button"
                                                variant="solid"
                                                block
                                                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-2.5 shadow-md hover:shadow-lg transition-all duration-200"
                                                onClick={handleLoadProfiles}
                                                loading={isFetchingProfiles || loadingProfiles}
                                                disabled={isFetchingProfiles || loadingProfiles}
                                            >
                                                <span className="flex items-center justify-center gap-2">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                    </svg>
                                                    Load Profiles
                                                </span>
                                            </Button>
                                            {(isFetchingProfiles || loadingProfiles) && (
                                                <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
                                                    <div className="flex items-center gap-2 text-xs text-purple-700">
                                                        <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                                        </svg>
                                                        <span className="font-medium">Fetching profiles from external API... This may take a moment.</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                                                <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <div className="flex-1">
                                                    <p className="text-green-700 font-medium text-sm">Profiles Loaded Successfully</p>
                                                    <p className="text-green-600 text-xs mt-0.5">
                                                        {profileOptions.length} profile{profileOptions.length !== 1 ? 's' : ''} • {serverOptions.length} server{serverOptions.length !== 1 ? 's' : ''}
                                                    </p>
                                                </div>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="plain"
                                                    className="text-purple-600 hover:text-purple-700 hover:bg-purple-50 font-medium transition-all duration-200 flex items-center gap-1.5 flex-shrink-0"
                                                    onClick={handleRefreshProfiles}
                                                    title="Refresh profiles and servers"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                                    </svg>
                                                    Refresh
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Profile Selection */}
                                {profilesLoaded && profileOptions.length > 0 && (
                                    <FormItem
                                        label="Profile"
                                        invalid={Boolean(errors.profile)}
                                        errorMessage={errors.profile?.message}
                                        className="border-2 border-purple-200 rounded-lg p-4 bg-white"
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
                                                        className="text-base"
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
                                        className="border-2 border-purple-200 rounded-lg p-4 bg-white"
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
                                                        className="text-base"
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
                                        className="border-2 border-purple-200 rounded-lg p-4 bg-white"
                                    >
                                        <Controller
                                            name="limitBytesTotal"
                                            control={control}
                                            render={({ field }) => (
                                                <div className="relative">
                                                    <Input
                                                        {...field}
                                                        type="text"
                                                        inputMode="decimal"
                                                        placeholder="e.g., 5.0 or 10"
                                                        className="transition-all duration-200 focus:ring-2 focus:ring-purple-500 pr-12 text-base"
                                                        onChange={(e) => {
                                                            const value = e.target.value
                                                            // Allow digits, a single decimal point, and numbers after decimal
                                                            if (value === '' || /^\d*\.?\d*$/.test(value)) {
                                                                field.onChange(value)
                                                            }
                                                        }}
                                                    />
                                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-purple-600 font-semibold bg-purple-100 px-2.5 py-1 rounded">
                                                        GB
                                                    </div>
                                                </div>
                                            )}
                                        />
                                    </FormItem>
                                )}
                            </>
                        ) : selectedType === 'mikrotik' && !selectedVesselId ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="bg-purple-100 p-4 rounded-full mb-4">
                                    <svg className="w-12 h-12 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <p className="text-gray-500 font-medium">Please select a vessel first</p>
                                <p className="text-sm text-gray-400 mt-1">Configuration options will appear here</p>
                            </div>
                        ) : null}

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
                                                    className={`transition-all duration-200 focus:ring-2 focus:ring-indigo-500 text-base ${
                                                        isAutoFilled ? 'bg-indigo-50 border-indigo-300 text-indigo-800 cursor-not-allowed font-medium' : ''
                                                    }`}
                                                />
                                                {isAutoFilled && (
                                                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-indigo-600 font-semibold bg-indigo-100 px-2.5 py-1 rounded flex items-center gap-1">
                                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                        </svg>
                                                        Auto-filled
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    }}
                                />
                            </FormItem>
                        )}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button
                        type="submit"
                        variant="solid"
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 shadow-lg hover:shadow-xl transition-all duration-200 text-base"
                        loading={isSubmitting || isGenerating}
                        disabled={isGenerating}
                        block
                    >
                        {isGenerating ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Generating PINs...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                Generate PINs
                            </span>
                        )}
                    </Button>
                </div>
            </Form>
        </div>
    )
}

export default PinGeneratorForm
