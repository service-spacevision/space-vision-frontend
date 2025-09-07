'use client'

import { Input, Select, Button } from '@/components/ui'
import { useAdminPanelStore } from '../_store'
import { HiSearch, HiX } from 'react-icons/hi'
import type { UserRole } from '../types'

type SelectOption = {
    value: string
    label: string
}

const UserFilters = () => {
    const { filters, setFilters, clearFilters } = useAdminPanelStore()

    const roleOptions: SelectOption[] = [
        { value: '', label: 'All Roles' },
        { value: 'admin', label: 'Administrator' },
        { value: 'team', label: 'Team Member' },
        { value: 'dmt', label: 'DMT' },
    ]

    const statusOptions: SelectOption[] = [
        { value: '', label: 'All Status' },
        { value: 'true', label: 'Active Users' },
        { value: 'false', label: 'Inactive Users' },
    ]

    const handleRoleChange = (option: SelectOption | null) => {
        const value = option?.value || ''
        setFilters({ role: value as UserRole || undefined })
    }

    const handleStatusChange = (option: SelectOption | null) => {
        const value = option?.value || ''
        const isActive = value === '' ? undefined : value === 'true'
        setFilters({ isActive })
    }

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilters({ search: e.target.value })
    }

    const handleClearFilters = () => {
        clearFilters()
    }

    const hasActiveFilters = !!(filters.search || filters.role || filters.isActive !== undefined)

    return (
        <div className="space-y-4">
            {/* All Filters in One Row */}
            <div className="flex flex-col lg:flex-row gap-4 items-end">
                {/* Search Bar */}
                <div className="flex-1 relative">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Search Users
                    </label>
                    <div className="relative">
                        <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <Input
                            placeholder="Search by email address..."
                            value={filters.search || ''}
                            onChange={handleSearchChange}
                            className="pl-10 pr-4 py-3"
                        />
                    </div>
                </div>
                
                {/* Role Filter */}
                <div className="w-full lg:w-64">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Filter by Role
                    </label>
                    <Select
                        instanceId="role-filter"
                        placeholder="All roles"
                        value={roleOptions.find(opt => opt.value === (filters.role || '')) || null}
                        onChange={handleRoleChange}
                        options={roleOptions}
                        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                        styles={{
                            menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                            menu: (base) => ({ ...base, zIndex: 9999 })
                        }}
                    />
                </div>
                
                {/* Status Filter */}
                <div className="w-full lg:w-64">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Filter by Status
                    </label>
                    <Select
                        instanceId="status-filter"
                        placeholder="All status"
                        value={statusOptions.find(opt => opt.value === (filters.isActive === undefined ? '' : filters.isActive.toString())) || null}
                        onChange={handleStatusChange}
                        options={statusOptions}
                        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                        styles={{
                            menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                            menu: (base) => ({ ...base, zIndex: 9999 })
                        }}
                    />
                </div>
                
                {/* Clear Filters Button */}
                {hasActiveFilters && (
                    <div className="w-full lg:w-auto">
                        <Button
                            variant="default"
                            onClick={handleClearFilters}
                            icon={<HiX />}
                            className="w-full lg:w-auto h-12 px-6"
                        >
                            Clear All
                        </Button>
                    </div>
                )}
            </div>

            {/* Active Filters Display */}
            {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                    <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Active filters:</span>
                    {filters.search && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                            Search: &ldquo;{filters.search}&rdquo;
                            <button
                                onClick={() => setFilters({ search: '' })}
                                className="ml-2 text-blue-600 hover:text-blue-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                    {filters.role && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                            Role: {roleOptions.find(opt => opt.value === filters.role)?.label}
                            <button
                                onClick={() => setFilters({ role: undefined })}
                                className="ml-2 text-green-600 hover:text-green-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                    {filters.isActive !== undefined && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                            Status: {filters.isActive ? 'Active' : 'Inactive'}
                            <button
                                onClick={() => setFilters({ isActive: undefined })}
                                className="ml-2 text-yellow-600 hover:text-yellow-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                </div>
            )}
        </div>
    )
}

export default UserFilters
