'use client'

import { useEffect } from 'react'
import PinGeneratorForm from './_components/PinGeneratorForm'
import PinTable from './_components/PinTable'
import PinGeneratorPlaceholder from './_components/PinGeneratorPlaceholder'
// import PinStats from './_components/PinStats'
import SuccessModal from './_components/SuccessModal'
import { transformPinDataArrayToStoredPins } from './utils'
import { useGeneratePins, useAllPins } from './_api/usePins'
import { usePinGeneratorStore } from './_store/pinGeneratorStore'
import { useAllVessels } from '@/app/(protected-pages)/platform/vessel-management/vessel-overview/_api/useVessels'
import type { PinGeneratorFormData, GeneratePinRequest, StoredPin } from './types'

export default function Page() {
    const {
        showTable,
        isGenerating,
        visiblePasswords,
        successModal,
        setShowTable,
        setIsGenerating,
        togglePasswordVisibility,
        showSuccessModal,
        hideSuccessModal
    } = usePinGeneratorStore()

    // API Hooks
    const { data: allPinsData, isLoading: loadingPins, refetch: refetchPins } = useAllPins()
    const { data: vesselsData } = useAllVessels()
    const generatePinsMutation = useGeneratePins()

    // Transform API data to UI format
    const transformedPins: StoredPin[] = allPinsData?.success && allPinsData.data
        ? transformPinDataArrayToStoredPins(allPinsData.data)
        : []

    const handleGenerate = async (data: PinGeneratorFormData) => {
        setIsGenerating(true)

        try {
            // Use vessel ID if available, otherwise find by name
            let vesselId: number
            let vesselName: string = data.vesselName

            if (data.vesselId) {
                // Use the vessel ID from the form
                vesselId = data.vesselId
                vesselName = data.vesselName
            } else if (data.vesselName === 'all-vessels') {
                // For "All Vessels", we'll use a special ID or handle differently
                // For now, let's use the first vessel as fallback
                vesselId = vesselsData?.data?.[0]?.id || 1
                vesselName = 'All Vessels'
            } else if (data.vesselName === 'choose-vessel' || !data.vesselName) {
                throw new Error('Please select a vessel')
            } else {
                // Find vessel by name (fallback for backward compatibility)
                const selectedVessel = vesselsData?.data?.find(vessel => vessel.name === data.vesselName)
                if (!selectedVessel) {
                    throw new Error('Selected vessel not found')
                }
                vesselId = selectedVessel.id
                vesselName = selectedVessel.name
            }

            const generateRequest: GeneratePinRequest = {
                vessel_id: vesselId,
                kitp: data.kitpNumber,
                number_of_pins_to_generate: data.numberOfPins
            }

            const response = await generatePinsMutation.mutateAsync(generateRequest)

            if (response.success) {
                setShowTable(true)
                showSuccessModal(data.numberOfPins, vesselName)
                // Refetch all pins to update the list
                await refetchPins()
            }
        } catch (error) {
            console.error('Error generating PINs:', error)
        } finally {
            setIsGenerating(false)
        }
    }

    const handleViewAllPins = () => {
        setShowTable(true)
    }

    // Auto-show table if there are pins
    useEffect(() => {
        if (transformedPins.length > 0 && !showTable) {
            setShowTable(true)
        }
    }, [transformedPins.length, showTable, setShowTable])

    return (
        <>
            <div className="space-y-6">
                {/* Statistics Dashboard */}
                {/* <PinStats pins={transformedPins} /> */}

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left side - Table or Placeholder */}
                    <div className="flex-1 order-2 lg:order-1">
                        {showTable && transformedPins.length > 0 ? (
                            <PinTable
                                pins={transformedPins}
                                onTogglePasswordVisibility={togglePasswordVisibility}
                                visiblePasswords={visiblePasswords}
                            />
                        ) : loadingPins ? (
                            <div className="flex justify-center items-center py-16">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                <span className="ml-3 text-gray-600">Loading PINs...</span>
                            </div>
                        ) : (
                            <PinGeneratorPlaceholder />
                        )}
                    </div>

                    {/* Right side - PIN Generator Form */}
                    <div className="w-full lg:w-96 order-1 lg:order-2">
                        <PinGeneratorForm
                            onGenerate={handleGenerate}
                            onViewAllPins={handleViewAllPins}
                            isGenerating={isGenerating}
                        />
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            <SuccessModal
                isVisible={successModal.isVisible}
                pinsGenerated={successModal.pinsGenerated}
                vesselName={successModal.vesselName}
                onClose={hideSuccessModal}
            />
        </>
    )
}
