'use client'

import { useMemo, useState } from 'react'
import PinGeneratorForm from './_components/PinGeneratorForm'
import PinTable from './_components/PinTable'
import PinGeneratorPlaceholder from './_components/PinGeneratorPlaceholder'
import SuccessModal from './_components/SuccessModal'
import { transformPinDataArrayToStoredPins } from './utils'
import { useGeneratePins, useAllPins } from './_api/usePins'
import { usePinGeneratorStore } from './_store/pinGeneratorStore'
import type { PinGeneratorFormData, GeneratePinRequest, StoredPin, GetPinsParams } from './types'
import Button from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'

export default function Page() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    
    const {
        showTable,
        isGenerating,
        visiblePasswords,
        currentPage,
        pageSize,
        filters,
        successModal,
        setShowTable,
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
                // Close modal after successful generation
                setIsModalOpen(false)
                
                // Prepare data for printing
                const generatedPins = transformPinDataArrayToStoredPins(response.data)
                sessionStorage.setItem('printPins', JSON.stringify(generatedPins))
                sessionStorage.setItem('printVessel', data.vesselName)
                sessionStorage.setItem('printNumberOfPins', data.numberOfPins.toString())
                // Store data limit in GB if available
                if (data.type === 'mikrotik' && data.limitBytesTotal) {
                    sessionStorage.setItem('printDataLimit', data.limitBytesTotal.toString())
                } else {
                    sessionStorage.removeItem('printDataLimit')
                }
                
                // Open print page in new tab
                window.open('/dashboards/quick-access/pin-generator/print', '_blank')
            }
        } catch (error) {
            console.error('Error generating PINs:', error)
        } finally {
            setIsGenerating(false)
        }
    }

    const handleOpenModal = () => {
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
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
                {/* Header with PIN Generator Button */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 shadow-sm">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                            <span className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-2.5 rounded-lg shadow-md">
                                🔐
                            </span>
                            PIN Management
                        </h1>
                        <p className="text-gray-600 mt-2 ml-1">Generate and manage secure PINs for vessel access</p>
                    </div>
                    <div className="flex items-center gap-3">
                        {!showTable && (
                            <Button 
                                variant="solid" 
                                onClick={() => setShowTable(true)}
                                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                <span>View PINs</span>
                            </Button>
                        )}
                        <Button 
                            variant="solid" 
                            onClick={handleOpenModal}
                            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span>Generate PIN</span>
                        </Button>
                    </div>
                </div>

                {/* PIN Table or Placeholder */}
                <div>
                    {showTable ? (
                        loadingPins ? (
                            <div className="flex flex-col justify-center items-center py-16 bg-white rounded-xl border border-gray-200">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
                                <span className="mt-4 text-gray-600 font-medium">Loading PINs...</span>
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
            </div>

            {/* PIN Generator Modal */}
            <Dialog
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                width={1000}
                className="custom-modal"
            >
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 -m-6 mb-6 p-6 rounded-t-lg border-b-2 border-blue-100">
                    <h5 className="flex items-center gap-3 text-2xl font-bold text-gray-800">
                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </div>
                        <div>
                            <div>PIN Generator</div>
                            <p className="text-sm font-normal text-gray-600 mt-1">Fill in the details to generate secure access PINs</p>
                        </div>
                    </h5>
                </div>
                <PinGeneratorForm
                    onGenerate={handleGenerate}
                    isGenerating={isGenerating}
                    onClose={handleCloseModal}
                />
            </Dialog>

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
