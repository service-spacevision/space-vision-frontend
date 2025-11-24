'use client'

import { useEffect, useState } from 'react'
import Card from '@/components/ui/Card'
import { HiCheckCircle } from 'react-icons/hi'

interface SuccessModalProps {
    isVisible: boolean
    pinsGenerated: number
    vesselName: string
    onClose: () => void
}

const SuccessModal = ({ isVisible, pinsGenerated, vesselName, onClose }: SuccessModalProps) => {
    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
        if (isVisible) {
            setIsAnimating(true)
            const timer = setTimeout(() => {
                onClose()
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [isVisible, onClose])

    if (!isVisible) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
            <Card className={`max-w-md mx-4 transform transition-all duration-500 ${isAnimating ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
                <div className="text-center py-8">
                    <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                        <HiCheckCircle className="w-8 h-8 text-green-600 animate-bounce" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        PINs Generated Successfully!
                    </h3>
                    <p className="text-gray-600 mb-4">
                        {pinsGenerated} secure PIN{pinsGenerated !== 1 ? 's' : ''} generated for <strong>{vesselName}</strong>
                    </p>
                    <div className="text-sm text-gray-500">
                        Automatically closing in 3 seconds...
                    </div>
                </div>
            </Card>
        </div>
    )
}

export default SuccessModal
