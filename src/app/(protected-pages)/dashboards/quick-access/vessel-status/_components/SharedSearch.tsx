'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { debounce } from 'lodash'
import Input from '@/components/ui/Input'
import { HiOutlineSearch } from 'react-icons/hi'
import { useVesselStatusStore } from '@/store/vesselStatusStore'

interface SharedSearchProps {
    loading?: boolean
    placeholder?: string
    className?: string
}

export default function SharedSearch({
    loading = false,
    placeholder = "Search by vessel name...",
    className = "w-64"
}: SharedSearchProps) {
    const { filters, updateFilter } = useVesselStatusStore()
    
    // Local state for search input to prevent API calls on every keystroke
    const [searchInput, setSearchInput] = useState(filters.search || '')
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    // Debounced search function
    const debouncedSearch = useMemo(
        () => debounce((searchTerm: string) => {
            updateFilter('search', searchTerm)
            // Reset to first page when search changes
            updateFilter('page', 1)
        }, 500),
        [updateFilter]
    )

    // Update local search input when filters.search changes (e.g., from external reset)
    useEffect(() => {
        setSearchInput(filters.search || '')
    }, [filters.search])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    // Handle search input change
    const handleSearchInputChange = (value: string) => {
        setSearchInput(value)
        debouncedSearch(value)
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])

    return (
        <div className="relative">
            <Input
                ref={searchInputRef}
                type="text"
                placeholder={placeholder}
                value={searchInput}
                onChange={(e) => handleSearchInputChange(e.target.value)}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                className={`pl-10 ${className}`}
                disabled={loading}
            />
            <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        </div>
    )
}