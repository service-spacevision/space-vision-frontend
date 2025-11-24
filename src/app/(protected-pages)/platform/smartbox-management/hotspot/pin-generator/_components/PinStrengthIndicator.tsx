'use client'

import { useMemo } from 'react'
import Progress from '@/components/ui/Progress'

interface PinStrengthIndicatorProps {
    password: string
    className?: string
}

const PinStrengthIndicator = ({ password, className }: PinStrengthIndicatorProps) => {
    const strength = useMemo(() => {
        if (!password) return { score: 0, label: '', color: '' }
        
        let score = 0
        
        // Length check
        if (password.length >= 8) score += 25
        
        // Character variety checks
        if (/[a-z]/.test(password)) score += 25
        if (/[A-Z]/.test(password)) score += 25
        if (/[0-9]/.test(password)) score += 15
        if (/[^A-Za-z0-9]/.test(password)) score += 10
        
        if (score <= 25) return { score, label: 'Weak', color: 'bg-red-500' }
        if (score <= 50) return { score, label: 'Fair', color: 'bg-yellow-500' }
        if (score <= 75) return { score, label: 'Good', color: 'bg-blue-500' }
        return { score, label: 'Strong', color: 'bg-green-500' }
    }, [password])

    if (!password) return null

    return (
        <div className={`space-y-2 ${className}`}>
            <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Password Strength</span>
                <span className={`font-semibold ${
                    strength.label === 'Weak' ? 'text-red-600' :
                    strength.label === 'Fair' ? 'text-yellow-600' :
                    strength.label === 'Good' ? 'text-blue-600' : 'text-green-600'
                }`}>
                    {strength.label}
                </span>
            </div>
            <Progress 
                percent={strength.score} 
                customColorClass={strength.color}
                size="sm"
                showInfo={false}
            />
        </div>
    )
}

export default PinStrengthIndicator
