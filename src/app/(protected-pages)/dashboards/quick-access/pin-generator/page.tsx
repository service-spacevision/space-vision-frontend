'use client'

import { useMemo } from 'react'
import PinGeneratorForm from './_components/PinGeneratorForm'
import PinTable from './_components/PinTable'
import PinGeneratorPlaceholder from './_components/PinGeneratorPlaceholder'
import SuccessModal from './_components/SuccessModal'
import { transformPinDataArrayToStoredPins } from './utils'
import { useGeneratePins, useAllPins } from './_api/usePins'
import { usePinGeneratorStore } from './_store/pinGeneratorStore'
import type { PinGeneratorFormData, GeneratePinRequest, StoredPin, GetPinsParams } from './types'

export default function Page() {
    const {
        showTable,
        isGenerating,
        visiblePasswords,
        currentPage,
        pageSize,
        filters,
        successModal,
        setShowTable,
        toggleShowTable,
        setIsGenerating,
        togglePasswordVisibility,
        setCurrentPage,
        setPageSize,
        showSuccessModal,
        hideSuccessModal
    } = usePinGeneratorStore()

    // Prepare API parameters - useMemo to prevent unnecessary re-renders
    const paginationParams: GetPinsParams = useMemo(() => ({
        page: currentPage,
        pageSize: pageSize,
        ...filters
    }), [currentPage, pageSize, filters])

    // API Hooks
    const { data: allPinsData, isLoading: loadingPins, refetch: refetchPins } = useAllPins(paginationParams)
    const generatePinsMutation = useGeneratePins()

    // Transform API data to UI format
    const transformedPins: StoredPin[] = allPinsData?.success && allPinsData.data
        ? transformPinDataArrayToStoredPins(allPinsData.data)
        : []

    // Get pagination info
    const paginationInfo = allPinsData?.pagination || {
        total: 0,
        page: currentPage,
        pageSize: pageSize
    }

    const handleGenerate = async (data: PinGeneratorFormData) => {
        setIsGenerating(true)

        try {
            // Validate required fields
            if (!data.vesselId || data.vesselName === 'choose-vessel' || !data.vesselName) {
                throw new Error('Please select a vessel')
            }

            // For 'other' type, KITP is required
            if (data.type === 'other' && !data.kitpNumber) {
                throw new Error('KITP number is required for other type')
            }

            // For 'mikrotik' type, profile, server, and limit are required
            if (data.type === 'mikrotik' && (!data.profile || !data.server || !data.limitBytesTotal)) {
                throw new Error('Profile, server, and data limit are required for Mikrotik type')
            }

            const generateRequest: GeneratePinRequest = {
                type: data.type,
                vessel_id: data.vesselId,
                vessel_name: data.vesselName,
                kitp: data.type === 'other' ? data.kitpNumber : undefined,
                number_of_pins_to_generate: data.numberOfPins,
                access_type: data.accessType,
                // Mikrotik-specific fields
                ...(data.type === 'mikrotik' && {
                    profile: data.profile,
                    server: data.server,
                    // Convert GB to bytes (1 GB = 1073741824 bytes)
                    limitBytesTotal: data.limitBytesTotal ? Math.round(data.limitBytesTotal * 1073741824) : undefined
                })
            }

            const response = await generatePinsMutation.mutateAsync(generateRequest)

            if (response.success) {
                setShowTable(true)
                // Reset to first page to see the newly generated pins
                setCurrentPage(1)
                showSuccessModal(data.numberOfPins, data.vesselName)
                // Refetch all pins to update the list
                await refetchPins()
            }
        } catch (error) {
            console.error('Error generating PINs:', error)
        } finally {
            setIsGenerating(false)
        }
    }

    const handleTogglePinsList = () => {
        toggleShowTable()
    }

    const handlePageChange = (page: number) => {
        if (page !== currentPage) {
            setCurrentPage(page)
        }
    }

    const handlePageSizeChange = (newPageSize: number) => {
        if (newPageSize !== pageSize) {
            // Batch the state updates to avoid multiple API calls
            setPageSize(newPageSize)
            if (currentPage !== 1) {
                setCurrentPage(1) // Reset to first page when changing page size
            }
        }
    }

    return (
        <>
            <div className="space-y-6">

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left side - Table or Placeholder */}
                    <div className="flex-1 order-2 lg:order-1">
                        {showTable ? (
                            loadingPins ? (
                                <div className="flex justify-center items-center py-16">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                    <span className="ml-3 text-gray-600">Loading PINs...</span>
                                </div>
                            ) : (
                                <PinTable
                                    pins={transformedPins}
                                    paginationInfo={paginationInfo}
                                    onTogglePasswordVisibility={togglePasswordVisibility}
                                    visiblePasswords={visiblePasswords}
                                    onPageChange={handlePageChange}
                                    onPageSizeChange={handlePageSizeChange}
                                />
                            )
                        ) : (
                            <PinGeneratorPlaceholder />
                        )}
                    </div>

                    {/* Right side - PIN Generator Form */}
                    <div className="w-full lg:w-96 order-1 lg:order-2">
                        <PinGeneratorForm
                            onGenerate={handleGenerate}
                            onTogglePinsList={handleTogglePinsList}
                            showTable={showTable}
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
