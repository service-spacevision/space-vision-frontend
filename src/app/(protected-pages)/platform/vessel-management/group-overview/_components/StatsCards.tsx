'use client'

import { Card } from '@/components/ui/Card'
import { HiOutlineUserGroup, HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineCollection } from 'react-icons/hi'
import type { GroupStats } from '../types'

interface StatsCardsProps {
    stats: GroupStats
    loading?: boolean
}

const StatCard = ({ 
    title, 
    value, 
    icon: Icon, 
    color = 'blue',
    loading = false 
}: {
    title: string
    value: string | number
    icon: React.ElementType
    color?: 'blue' | 'emerald' | 'red' | 'purple'
    loading?: boolean
}) => {
    // Ensure value is never NaN or undefined
    const displayValue = typeof value === 'number' && isNaN(value) ? 0 : (value ?? 0)
    const colorClasses = {
        blue: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20 dark:text-blue-400',
        emerald: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400',
        red: 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400',
        purple: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20 dark:text-purple-400'
    }

    return (
        <Card className="p-6">
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                        {title}
                    </p>
                    {loading ? (
                        <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                    ) : (
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                            {displayValue}
                        </p>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </Card>
    )
}

export default function StatsCards({ stats, loading = false }: StatsCardsProps) {
    // Ensure stats object has safe default values
    const safeStats = {
        totalGroups: stats?.totalGroups ?? 0,
        activeGroups: stats?.activeGroups ?? 0,
        inactiveGroups: stats?.inactiveGroups ?? 0,
        totalVessels: stats?.totalVessels ?? 0,
        averageVesselsPerGroup: stats?.averageVesselsPerGroup ?? 0,
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <StatCard
                title="Total Groups"
                value={safeStats.totalGroups}
                icon={HiOutlineUserGroup}
                color="blue"
                loading={loading}
            />
            <StatCard
                title="Active Groups"
                value={safeStats.activeGroups}
                icon={HiOutlineCheckCircle}
                color="emerald"
                loading={loading}
            />
            <StatCard
                title="Inactive Groups"
                value={safeStats.inactiveGroups}
                icon={HiOutlineXCircle}
                color="red"
                loading={loading}
            />
            <StatCard
                title="Total Vessels"
                value={safeStats.totalVessels}
                icon={HiOutlineCollection}
                color="purple"
                loading={loading}
            />
        </div>
    )
}
