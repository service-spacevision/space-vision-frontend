'use client'

import { Button } from '@/components/ui'
import { HiCheck, HiX } from 'react-icons/hi'

interface ActionBarProps {
    selectedCount: number
    totalCount: number
    onSelectAll: () => void
    onSelectNone: () => void
    onSave: () => void
    saving?: boolean
    disabled?: boolean
}

const ActionBar = ({
    selectedCount,
    totalCount,
    onSelectAll,
    onSelectNone,
    onSave,
    saving = false,
    disabled = false
}: ActionBarProps) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                        {selectedCount} of {totalCount} selected
                    </span>
                    {selectedCount > 0 && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                    )}
                </div>
                
                <div className="flex items-center gap-2">
                    <Button
                        size="sm"
                        variant="default"
                        onClick={onSelectAll}
                        disabled={disabled || saving || selectedCount === totalCount}
                        icon={<HiCheck />}
                    >
                        Select All
                    </Button>
                    
                    <Button
                        size="sm"
                        variant="default"
                        onClick={onSelectNone}
                        disabled={disabled || saving || selectedCount === 0}
                        icon={<HiX />}
                    >
                        Clear All
                    </Button>
                </div>
            </div>
            
            <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedCount === totalCount ? (
                        <span className="text-green-600 dark:text-green-400 font-medium">
                            All groups selected
                        </span>
                    ) : selectedCount === 0 ? (
                        <span className="text-gray-500">No groups selected</span>
                    ) : (
                        <span>Partial selection</span>
                    )}
                </div>
                
                <Button
                    variant="solid"
                    loading={saving}
                    disabled={disabled}
                    onClick={onSave}
                    className="min-w-[120px]"
                >
                    {saving ? 'Updating...' : 'Update Access'}
                </Button>
            </div>
        </div>
    )
}

export default ActionBar