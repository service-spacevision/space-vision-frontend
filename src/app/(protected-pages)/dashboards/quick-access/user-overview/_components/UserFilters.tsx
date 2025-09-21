'use client'

import { useState } from 'react'
import { Input, Select, Button } from '@/components/ui'
import { HiSearch, HiX } from 'react-icons/hi'

type SelectOption = {
    value: string
    label: string
}

const UserFilters = () => {
    const [searchValue, setSearchValue] = useState('')
    const [selectedRole, setSelectedRole] = useState<SelectOption | null>(null)
    const [selectedOrganization, setSelectedOrganization] = useState<SelectOption | null>(null)
    const [selectedStatus, setSelectedStatus] = useState<SelectOption | null>(null)

    // Mock options for UI demonstration
    const roleOptions: SelectOption[] = [
        { value: '', label: 'All Roles' },
        { value: 'admin', label: 'Administrator' },
        { value: 'team', label: 'Team Member' },
        { value: 'dmt', label: 'DMT' },
    ]

    const organizationOptions: SelectOption[] = [
        { value: '', label: 'All Organizations' },
        { value: 'space-vision', label: 'Space Vision' },
        { value: 'subsidiary', label: 'Subsidiary' },
    ]

    const statusOptions: SelectOption[] = [
        { value: '', label: 'All Status' },
        { value: 'active', label: 'Active Users' },
        { value: 'inactive', label: 'Inactive Users' },
    ]

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value)
    }

    const handleClearFilters = () => {
        setSearchValue('')
        setSelectedRole(null)
        setSelectedOrganization(null)
        setSelectedStatus(null)
    }

    const hasActiveFilters = !!(searchValue || selectedRole?.value || selectedOrganization?.value || selectedStatus?.value)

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
                            placeholder="Search by email, name, or username..."
                            value={searchValue}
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
                        value={selectedRole}
                        onChange={setSelectedRole}
                        options={roleOptions}
                        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                        styles={{
                            menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                            menu: (base) => ({ ...base, zIndex: 9999 })
                        }}
                    />
                </div>

                {/* Organization Filter */}
                <div className="w-full lg:w-64">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Filter by Organization
                    </label>
                    <Select
                        instanceId="organization-filter"
                        placeholder="All organizations"
                        value={selectedOrganization}
                        onChange={setSelectedOrganization}
                        options={organizationOptions}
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
                        value={selectedStatus}
                        onChange={setSelectedStatus}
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
                    {searchValue && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                            Search: &ldquo;{searchValue}&rdquo;
                            <button
                                onClick={() => setSearchValue('')}
                                className="ml-2 text-blue-600 hover:text-blue-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                    {selectedRole?.value && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                            Role: {selectedRole.label}
                            <button
                                onClick={() => setSelectedRole(null)}
                                className="ml-2 text-green-600 hover:text-green-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                    {selectedOrganization?.value && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                            Organization: {selectedOrganization.label}
                            <button
                                onClick={() => setSelectedOrganization(null)}
                                className="ml-2 text-purple-600 hover:text-purple-800"
                            >
                                <HiX className="h-3 w-3" />
                            </button>
                        </span>
                    )}
                    {selectedStatus?.value && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                            Status: {selectedStatus.label}
                            <button
                                onClick={() => setSelectedStatus(null)}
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
