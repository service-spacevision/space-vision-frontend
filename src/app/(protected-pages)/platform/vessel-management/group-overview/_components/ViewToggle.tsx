'use client'

import { Button } from '@/components/ui/Button'
import { HiOutlineViewList, HiOutlineViewBoards } from 'react-icons/hi'

export type ViewMode = 'table' | 'tree'

interface ViewToggleProps {
    currentView: ViewMode
    onViewChange: (view: ViewMode) => void
    disabled?: boolean
}

export default function ViewToggle({ currentView, onViewChange, disabled = false }: ViewToggleProps) {
    return (
        <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-1 bg-gray-50 dark:bg-gray-800">
            <Button
                variant={currentView === 'table' ? 'solid' : 'plain'}
                size="sm"
                onClick={() => onViewChange('table')}
                disabled={disabled}
                icon={<HiOutlineViewList />}
                className={`${
                    currentView === 'table'
                        ? 'bg-primary dark:bg-gray-700 shadow-sm'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                } rounded-md`}
            >
                Table View
            </Button>
            <Button
                variant={currentView === 'tree' ? 'solid' : 'plain'}
                size="sm"
                onClick={() => onViewChange('tree')}
                disabled={disabled}
                icon={<HiOutlineViewBoards />}
                className={`${
                    currentView === 'tree'
                        ? 'bg-primary dark:bg-gray-700 shadow-sm'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                } rounded-md ml-1`}
            >
                Tree View
            </Button>
        </div>
    )
}