'use client'

// import { useRouter } from 'next/navigation'
import PinGeneratorForm from '../pin-generator/_components/PinGeneratorForm'
import SuccessModal from './_components/SuccessModal'
import { transformPinDataArrayToStoredPins } from './utils'
import { useGeneratePins } from './_api/usePins'
import { usePinGeneratorStore } from './_store/pinGeneratorStore'
import type { PinGeneratorFormData, GeneratePinRequest } from './types'
// import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

export default function Page() {
    // const router = useRouter()
    
    const {
        isGenerating,
        successModal,
        setIsGenerating,
        setCurrentPage,
        showSuccessModal,
        hideSuccessModal
    } = usePinGeneratorStore()

    // API Hooks
    const generatePinsMutation = useGeneratePins()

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

            // Convert string values to numbers
            const numberOfPins = Number(data.numberOfPins)
            const limitBytesTotal = data.limitBytesTotal ? Number(data.limitBytesTotal) : undefined

            const generateRequest: GeneratePinRequest = {
                type: data.type,
                vessel_id: data.vesselId,
                vessel_name: data.vesselName,
                kitp: data.type === 'other' ? data.kitpNumber : undefined,
                number_of_pins_to_generate: numberOfPins,
                access_type: data.accessType,
                // Mikrotik-specific fields
                ...(data.type === 'mikrotik' && {
                    profile: data.profile,
                    server: data.server,
                    // Convert GB to bytes (1 GB = 1073741824 bytes)
                    limitBytesTotal: limitBytesTotal ? Math.round(limitBytesTotal * 1073741824) : undefined
                })
            }

            const response = await generatePinsMutation.mutateAsync(generateRequest)

            if (response.success) {
                // Reset to first page to see the newly generated pins
                setCurrentPage(1)
                showSuccessModal(numberOfPins, data.vesselName)


                // Prepare data for printing
                const generatedPins = transformPinDataArrayToStoredPins(
                    response.data,
                )
                sessionStorage.setItem(
                    'printPins',
                    JSON.stringify(generatedPins),
                )
                sessionStorage.setItem('printVessel', data.vesselName)
                sessionStorage.setItem('printNumberOfPins', numberOfPins.toString())
                // Store data limit in GB if available
                if (data.type === 'mikrotik' && limitBytesTotal) {
                    sessionStorage.setItem('printDataLimit', limitBytesTotal.toString())
                } else {
                    sessionStorage.removeItem('printDataLimit')
                }

                // Open print page in new tab
                window.open(
                    '/platform/smartbox-management/hotspot/pin-generator/print',
                    '_blank',
                )
            } else {
                console.error('Failed to generate PINs:', response.message)
            }
        } catch (error) {
            console.error('Error generating PINs:', error)
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <>
            <div className="space-y-6">
                {/* Header */}
                {/* <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100 shadow-sm">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                            <span className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-2.5 rounded-lg shadow-md">
                                🔐
                            </span>
                            PIN Generator
                        </h1>
                        <p className="text-gray-600 mt-2 ml-1">Generate secure PINs for vessel access</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button 
                            variant="solid" 
                            onClick={() => router.push('/platform/smartbox-management/hotspot/pin-list')}
                            className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-200 whitespace-nowrap"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>View PINs</span>
                        </Button>
                    </div>
                </div> */}

                {/* PIN Generator Form in Card */}
                <Card>
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 -m-6 mb-6 p-6 rounded-t-lg border-b-2 border-blue-100">
                        <h5 className="flex items-center gap-3 text-2xl font-bold text-gray-800">
                            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <div>
                                <div>Generate New PINs</div>
                                <p className="text-sm font-normal text-gray-600 mt-1">Fill in the details to generate secure access PINs</p>
                            </div>
                        </h5>
                    </div>
                    <PinGeneratorForm
                        onGenerate={handleGenerate}
                        isGenerating={isGenerating}
                    />
                </Card>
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
