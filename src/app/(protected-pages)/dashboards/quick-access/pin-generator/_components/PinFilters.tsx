'use client'

import { useState } from 'react'
import { HiFilter } from 'react-icons/hi'
import Button from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { usePinGeneratorStore } from '../_store/pinGeneratorStore'
import PinFilterModal from './PinFilterModal'
import type { GetPinsParams } from '../types'

const PinFilters = () => {
    const { filters, setFilters, clearFilters } = usePinGeneratorStore()
    const [isModalOpen, setIsModalOpen] = useState(false)

    const handleFiltersChange = (newFilters: Omit<GetPinsParams, 'page' | 'pageSize'>) => {
        setFilters(newFilters)
        setIsModalOpen(false)
    }

    const handleResetFilters = () => {
        clearFilters()
        setIsModalOpen(false)
    }

    const hasActiveFilters = () => {
        return Object.keys(filters).length > 0 && Object.values(filters).some(value => 
            value !== undefined && value !== null && value !== ''
        )
    }

    const getActiveFilterCount = () => {
        return Object.values(filters).filter(value => 
            value !== undefined && value !== null && value !== ''
        ).length
    }

    return (
        <>
            <div className="mb-4 flex items-center justify-between">
                <Button
                    size="md"
                    variant="plain"
                    icon={<HiFilter />}
                    onClick={() => setIsModalOpen(true)}
                    className={`${hasActiveFilters() ? 'text-blue-600 bg-blue-50' : 'text-gray-600'} hover:text-blue-700 relative`}
                >
                    Filters
                    {hasActiveFilters() && (
                        <Badge className="ml-2 bg-primary text-white py-1.5 px-3 rounded-full text-xs absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2">
                            {getActiveFilterCount()}
                        </Badge>
                    )}
                </Button>

                {hasActiveFilters() && (
                    <Button
                        size="sm"
                        variant="plain"
                        onClick={clearFilters}
                        className="text-gray-500 hover:text-red-600"
                    >
                        Clear All Filters
                    </Button>
                )}
            </div>

            <PinFilterModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onResetFilters={handleResetFilters}
            />
        </>
    )
}

export default PinFilters