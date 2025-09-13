'use client'

import { Card, Checkbox } from '@/components/ui'
import type { Group } from '../types'

interface GroupCardProps {
    group: Group
    isSelected: boolean
    onToggle: (groupId: string) => void
    loading?: boolean
}

const GroupCard = ({ 
    group, 
    isSelected, 
    onToggle, 
    loading = false 
}: GroupCardProps) => {
    const handleToggle = () => {
        if (!loading && group.enabled) {
            onToggle(group.id)
        }
    }

    return (
        <Card
            className={`
                transition-all duration-200 cursor-pointer relative overflow-hidden
                ${group.enabled 
                    ? 'hover:shadow-md hover:border-primary/30' 
                    : 'opacity-60 cursor-not-allowed'
                }
                ${isSelected && group.enabled 
                    ? 'ring-2 ring-primary border-primary bg-primary/5' 
                    : ''
                }
                ${loading ? 'pointer-events-none opacity-70' : ''}
            `}
            onClick={handleToggle}
            bordered
        >
            <div className="flex items-start gap-3 p-4">
                <div className="flex items-center pt-0.5">
                    <Checkbox
                        checked={isSelected}
                        disabled={!group.enabled || loading}
                        onChange={() => {
                            if (group.enabled && !loading) {
                                onToggle(group.id)
                            }
                        }}
                        className="pointer-events-none"
                    />
                </div>
                
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className={`
                            font-medium text-sm leading-5 truncate
                            ${group.enabled 
                                ? 'text-gray-900 dark:text-gray-100' 
                                : 'text-gray-500 dark:text-gray-500'
                            }
                        `}>
                            {group.name}
                        </h3>
                        
                        {!group.enabled && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                                Disabled
                            </span>
                        )}
                    </div>
                    
                    {group.description && (
                        <p className={`
                            text-xs leading-4 line-clamp-2
                            ${group.enabled 
                                ? 'text-gray-600 dark:text-gray-400' 
                                : 'text-gray-400 dark:text-gray-600'
                            }
                        `}>
                            {group.description}
                        </p>
                    )}
                </div>
            </div>
            
            {/* Selected indicator */}
            {isSelected && group.enabled && (
                <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
            )}
        </Card>
    )
}

export default GroupCard