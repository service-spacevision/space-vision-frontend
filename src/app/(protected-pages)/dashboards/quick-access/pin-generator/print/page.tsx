'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import PinPrintView from '../_components/PinPrintView'
import Button from '@/components/ui/Button'
import type { StoredPin } from '../types'

function PrintPageContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const [pins, setPins] = useState<StoredPin[]>([])
    const [vesselName, setVesselName] = useState<string>('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Get pins data from URL params or sessionStorage
        const pinsData = searchParams.get('pins')
        const vessel = searchParams.get('vessel')
        
        if (pinsData) {
            try {
                const parsedPins = JSON.parse(decodeURIComponent(pinsData))
                setPins(parsedPins)
                setVesselName(vessel || '')
            } catch (error) {
                console.error('Error parsing pins data:', error)
            }
        } else {
            // Try to get from sessionStorage
            const storedPins = sessionStorage.getItem('printPins')
            const storedVessel = sessionStorage.getItem('printVessel')
            
            if (storedPins) {
                try {
                    setPins(JSON.parse(storedPins))
                    setVesselName(storedVessel || '')
                } catch (error) {
                    console.error('Error parsing stored pins:', error)
                }
            }
        }
        
        setIsLoading(false)
    }, [searchParams])

    // Set dynamic document title for PDF filename
    useEffect(() => {
        if (pins.length > 0) {
            const timestamp = new Date().toISOString().split('T')[0] // YYYY-MM-DD
            const vesselPart = vesselName ? `${vesselName.replace(/[^a-zA-Z0-9]/g, '_')}_` : ''
            
            // Get numberOfPins and dataLimit from sessionStorage
            const numberOfPins = sessionStorage.getItem('printNumberOfPins')
            const dataLimitGB = sessionStorage.getItem('printDataLimit')
            
            // Build filename parts
            const parts = [vesselPart.slice(0, -1)] // Remove trailing underscore
            
            if (numberOfPins) {
                parts.push(`${numberOfPins}_PINs`)
            } else {
                // If no numberOfPins, this is from table selection
                parts.push(`${pins.length}_PINs`)
            }
            
            if (dataLimitGB) {
                parts.push(`${dataLimitGB}GB`)
            }
            
            parts.push(timestamp)
            
            document.title = parts.filter(Boolean).join('_')
        }
    }, [pins, vesselName])

    const handlePrint = () => {
        window.print()
    }

    const handleClose = () => {
        // Clear sessionStorage
        sessionStorage.removeItem('printPins')
        sessionStorage.removeItem('printVessel')
        sessionStorage.removeItem('printNumberOfPins')
        sessionStorage.removeItem('printDataLimit')
        
        // Close the tab if it was opened in a new tab
        // Otherwise, navigate back
        if (window.opener) {
            window.close()
        } else {
            router.back()
        }
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
            </div>
        )
    }

    if (pins.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="text-center">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">No PINs to Print</h2>
                    <p className="text-gray-500 mb-4">There are no PINs available for printing.</p>
                    <Button onClick={handleClose}>Go Back</Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen print:bg-white print:min-h-0 bg-gray-50">
            {/* Print Controls - Hidden on print */}
            <div className="print:hidden sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Print Preview - {pins.length} Voucher{pins.length !== 1 ? 's' : ''}
                        </h2>
                        <p className="text-sm text-gray-600">
                            {vesselName && `Vessel: ${vesselName}`}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            variant="plain"
                            onClick={handleClose}
                            className="border-2 border-gray-300"
                        >
                            Close
                        </Button>
                        <Button
                            variant="solid"
                            onClick={handlePrint}
                            className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                            </svg>
                            Print (Ctrl+P)
                        </Button>
                    </div>
                </div>
            </div>

            {/* Print Content */}
            <div className="max-w-7xl mx-auto px-4 py-6 print:p-0 print:max-w-none">
                <PinPrintView pins={pins} vesselName={vesselName} />
            </div>
        </div>
    )
}

export default function PrintPage() {
    return (
        <Suspense fallback={
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
            </div>
        }>
            <PrintPageContent />
        </Suspense>
    )
}
