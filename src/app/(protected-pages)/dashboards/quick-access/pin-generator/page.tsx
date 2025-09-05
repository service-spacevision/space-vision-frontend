'use client'

import { useState } from 'react'
import PinGeneratorForm from './_components/PinGeneratorForm'
import PinTable from './_components/PinTable'
import PinGeneratorPlaceholder from './_components/PinGeneratorPlaceholder'
import PinStats from './_components/PinStats'
import SuccessModal from './_components/SuccessModal'
import { generatePins, delay } from './utils'
import type { PinGeneratorFormData, PinGeneratorState } from './types'

export default function Page() {
    const [state, setState] = useState<PinGeneratorState>({
        showTable: false,
        generatedPins: [],
        isGenerating: false
    })
    const [visiblePasswords, setVisiblePasswords] = useState<Set<string>>(new Set())
    const [successModal, setSuccessModal] = useState<{
        isVisible: boolean
        pinsGenerated: number
        vesselName: string
    }>({
        isVisible: false,
        pinsGenerated: 0,
        vesselName: ''
    })

    const handleGenerate = async (data: PinGeneratorFormData) => {
        setState(prev => ({ ...prev, isGenerating: true }))
        
        try {
            // Simulate API call delay
            await delay(1500)
            
            const newPins = generatePins(data.vesselName, data.kitpNumber, data.numberOfPins)
            
            setState(prev => ({
                ...prev,
                generatedPins: [...prev.generatedPins, ...newPins],
                isGenerating: false,
                showTable: true
            }))

            // Show success modal
            setSuccessModal({
                isVisible: true,
                pinsGenerated: data.numberOfPins,
                vesselName: data.vesselName
            })
        } catch (error) {
            console.error('Error generating PINs:', error)
            setState(prev => ({ ...prev, isGenerating: false }))
        }
    }

    const handleViewAllPins = () => {
        setState(prev => ({ ...prev, showTable: true }))
    }

    const handleTogglePasswordVisibility = (pinId: string) => {
        setVisiblePasswords(prev => {
            const newSet = new Set(prev)
            if (newSet.has(pinId)) {
                newSet.delete(pinId)
            } else {
                newSet.add(pinId)
            }
            return newSet
        })
    }

    const handleCloseSuccessModal = () => {
        setSuccessModal(prev => ({ ...prev, isVisible: false }))
    }

    return (
        <>
            <div className="space-y-6">
                {/* Statistics Dashboard */}
                <PinStats pins={state.generatedPins} />
                
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left side - Table or Placeholder */}
                    <div className="flex-1 order-2 lg:order-1">
                        {state.showTable ? (
                            <PinTable
                                pins={state.generatedPins}
                                onTogglePasswordVisibility={handleTogglePasswordVisibility}
                                visiblePasswords={visiblePasswords}
                            />
                        ) : (
                            <PinGeneratorPlaceholder />
                        )}
                    </div>
                    
                    {/* Right side - PIN Generator Form */}
                    <div className="w-full lg:w-96 order-1 lg:order-2">
                        <PinGeneratorForm
                            onGenerate={handleGenerate}
                            onViewAllPins={handleViewAllPins}
                            isGenerating={state.isGenerating}
                        />
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            <SuccessModal
                isVisible={successModal.isVisible}
                pinsGenerated={successModal.pinsGenerated}
                vesselName={successModal.vesselName}
                onClose={handleCloseSuccessModal}
            />
        </>
    )
}
