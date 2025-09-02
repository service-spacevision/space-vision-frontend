'use client'

import { Card } from '@/components/ui/Card'
import type { VesselData } from '../types'
import { calculateTotalUsage } from '../utils'

interface UsageStatsProps {
    data: VesselData[]
}

export default function UsageStats({ data }: UsageStatsProps) {
    const stats = calculateTotalUsage(data)

    const statCards = [
        {
            title: 'Total Vessels',
            value: stats.vesselCount,
            suffix: '',
            color: 'text-blue-600 dark:text-blue-400'
        },
        {
            title: 'Total Priority Usage',
            value: stats.totalPriority.toFixed(2),
            suffix: 'GB',
            color: 'text-green-600 dark:text-green-400'
        },
        {
            title: 'Total Standard Usage',
            value: stats.totalStandard.toFixed(2),
            suffix: 'GB',
            color: 'text-yellow-600 dark:text-yellow-400'
        },
        {
            title: 'Total Combined Usage',
            value: stats.totalCombined.toFixed(2),
            suffix: 'GB',
            color: 'text-purple-600 dark:text-purple-400'
        }
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {statCards.map((stat, index) => (
                <Card key={index} className="p-4">
                    <div className="text-center">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                            {stat.title}
                        </p>
                        <div className="flex items-center justify-center space-x-1">
                            <span className={`text-2xl font-bold ${stat.color}`}>
                                {stat.value}
                            </span>
                            {stat.suffix && (
                                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                    {stat.suffix}
                                </span>
                            )}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    )
}
