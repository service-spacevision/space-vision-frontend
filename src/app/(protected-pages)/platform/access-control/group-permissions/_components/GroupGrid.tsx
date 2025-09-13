'use client'

import { Skeleton } from '@/components/ui'
import GroupCard from './GroupCard'
import type { Group } from '../types'

interface GroupGridProps {
    groups: Group[]
    selectedGroups: string[]
    onGroupToggle: (groupId: string) => void
    loading?: boolean
}

const GroupGrid = ({ 
    groups, 
    selectedGroups, 
    onGroupToggle, 
    loading = false 
}: GroupGridProps) => {
    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {Array.from({ length: 12 }).map((_, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                        <div className="flex items-start gap-3">
                            <Skeleton className="w-4 h-4 mt-0.5" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-3 w-2/3" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    if (groups.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No Groups Found
                </h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                    There are no groups available to configure permissions for.
                </p>
            </div>
        )
    }

    // Sort groups: enabled first, then by name
    const sortedGroups = [...groups].sort((a, b) => {
        if (a.enabled !== b.enabled) {
            return a.enabled ? -1 : 1
        }
        return a.name.localeCompare(b.name)
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                <span>
                    {selectedGroups.length} of {groups.filter(g => g.enabled).length} groups selected
                </span>
                <span>
                    {groups.filter(g => !g.enabled).length} disabled
                </span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedGroups.map((group) => (
                    <GroupCard
                        key={group.id}
                        group={group}
                        isSelected={selectedGroups.includes(group.id)}
                        onToggle={onGroupToggle}
                        loading={loading}
                    />
                ))}
            </div>
        </div>
    )
}

export default GroupGrid