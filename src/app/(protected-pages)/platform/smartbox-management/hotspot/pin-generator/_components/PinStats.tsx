'use client'

import Card from '@/components/ui/Card'
import { HiKey, HiServer, HiClock, HiShieldCheck } from 'react-icons/hi'
import type { StoredPin, PaginationData } from '../types'

interface PinStatsProps {
    pins: StoredPin[] // Current page pins
    paginationInfo: PaginationData // Total information
    vesselsCount?: number // Total unique vessels
}

const PinStats = ({ pins, paginationInfo, vesselsCount }: PinStatsProps) => {
    const stats = {
        totalPins: paginationInfo.total, // Use total from API instead of current page
        uniqueVessels: vesselsCount || new Set(pins.map(pin => pin.vesselName)).size,
        recentPins: pins.filter(pin => {
            const hourAgo = new Date(Date.now() - 60 * 60 * 1000)
            return pin.createdAt > hourAgo
        }).length,
        strongPins: pins.filter(pin => {
            // Simple strength check
            return pin.password.length >= 8 && 
                   /[A-Z]/.test(pin.password) && 
                   /[0-9]/.test(pin.password) && 
                   /[^A-Za-z0-9]/.test(pin.password)
        }).length
    }

    const statItems = [
        {
            icon: HiKey,
            label: 'Total PINs',
            value: stats.totalPins,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100'
        },
        {
            icon: HiServer,
            label: 'Unique Vessels',
            value: stats.uniqueVessels,
            color: 'text-green-600',
            bgColor: 'bg-green-100'
        },
        {
            icon: HiClock,
            label: 'Recent (1h)',
            value: stats.recentPins,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100',
            subtitle: 'current page'
        },
        {
            icon: HiShieldCheck,
            label: 'Strong PINs',
            value: stats.strongPins,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100',
            subtitle: 'current page'
        }
    ]

    if (paginationInfo.total === 0) return null

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {statItems.map((item, index) => (
                <Card key={index} className="p-4">
                    <div className="flex items-center">
                        <div className={`${item.bgColor} p-3 rounded-lg mr-3`}>
                            <item.icon className={`w-6 h-6 ${item.color}`} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-gray-900">
                                {item.value}
                            </div>
                            <div className="text-sm text-gray-600">
                                {item.label}
                                {item.subtitle && (
                                    <div className="text-xs text-gray-400">
                                        ({item.subtitle})
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    )
}

export default PinStats
