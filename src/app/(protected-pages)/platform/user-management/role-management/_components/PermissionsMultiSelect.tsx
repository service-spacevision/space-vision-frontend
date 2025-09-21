'use client'

import { useState, useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Dialog } from '@/components/ui/Dialog'
import { Spinner } from '@/components/ui/Spinner'
import { HiOutlineSearch, HiOutlineShieldCheck, HiOutlineX } from 'react-icons/hi'
import { usePermissions } from '../_api/useRoles'
import { useRoleManagementStore } from '../_store/roleManagementStore'
import type { Permission } from '../types'

interface PermissionsMultiSelectProps {
    selectedPermissions: string[]
    onPermissionsChange: (permissions: string[]) => void
}

const PermissionsMultiSelect = ({ selectedPermissions, onPermissionsChange }: PermissionsMultiSelectProps) => {
    const [searchInput, setSearchInput] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string>('all')
    const { showPermissionDialog, setShowPermissionDialog } = useRoleManagementStore()
    
    const { data: permissions = [], isLoading } = usePermissions()

    // Get unique categories
    const categories = useMemo(() => {
        const cats = [...new Set(permissions.map(p => p.category))]
        return ['all', ...cats.sort()]
    }, [permissions])

    // Filter permissions based on search and category
    const filteredPermissions = useMemo(() => {
        let filtered = permissions

        if (selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category === selectedCategory)
        }

        if (searchInput.trim()) {
            const search = searchInput.toLowerCase()
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(search) ||
                p.description.toLowerCase().includes(search) ||
                p.resource.toLowerCase().includes(search) ||
                p.section.toLowerCase().includes(search)
            )
        }

        return filtered
    }, [permissions, searchInput, selectedCategory])

    // Group permissions by section
    const groupedPermissions = useMemo(() => {
        const groups: Record<string, Permission[]> = {}
        filteredPermissions.forEach(permission => {
            if (!groups[permission.section]) {
                groups[permission.section] = []
            }
            groups[permission.section].push(permission)
        })
        return groups
    }, [filteredPermissions])

    const handlePermissionToggle = (permissionName: string) => {
        const newPermissions = selectedPermissions.includes(permissionName)
            ? selectedPermissions.filter(p => p !== permissionName)
            : [...selectedPermissions, permissionName]
        
        onPermissionsChange(newPermissions)
    }

    const handleSelectAll = () => {
        const allPermissionNames = filteredPermissions.map(p => p.name)
        const newPermissions = [...new Set([...selectedPermissions, ...allPermissionNames])]
        onPermissionsChange(newPermissions)
    }

    const handleSelectNone = () => {
        const filteredPermissionNames = filteredPermissions.map(p => p.name)
        const newPermissions = selectedPermissions.filter(p => !filteredPermissionNames.includes(p))
        onPermissionsChange(newPermissions)
    }

    const handleRemovePermission = (permissionName: string) => {
        onPermissionsChange(selectedPermissions.filter(p => p !== permissionName))
    }

    const selectedPermissionObjects = permissions.filter(p => selectedPermissions.includes(p.name))

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Permissions
                    </label>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Select the permissions this role should have
                    </p>
                </div>
                <Button
                    size="sm"
                    onClick={() => setShowPermissionDialog(true)}
                    icon={<HiOutlineShieldCheck />}
                >
                    Manage Permissions
                </Button>
            </div>

            {/* Selected Permissions Display */}
            {selectedPermissions.length > 0 && (
                <Card className="p-4 bg-blue-50 dark:bg-blue-950/20">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                            Selected Permissions ({selectedPermissions.length})
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {selectedPermissionObjects.map((permission) => (
                            <Badge
                                key={permission.name}
                                className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300 flex items-center gap-1"
                            >
                                {permission.name}
                                <button
                                    onClick={() => handleRemovePermission(permission.name)}
                                    className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
                                >
                                    <HiOutlineX className="w-3 h-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                </Card>
            )}

            {/* Permission Selection Dialog */}
            <Dialog
                isOpen={showPermissionDialog}
                onClose={() => setShowPermissionDialog(false)}
                className="max-w-4xl"
            >
                <div className="space-y-6">
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Select Permissions
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Choose which permissions to assign to this role
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Spinner size="lg" />
                        </div>
                    ) : (
                        <>
                            {/* Search and Filter Controls */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1 relative">
                                    <Input
                                        type="text"
                                        placeholder="Search permissions..."
                                        value={searchInput}
                                        onChange={(e) => setSearchInput(e.target.value)}
                                        className="pl-10"
                                    />
                                    <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                </div>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                                >
                                    {categories.map(category => (
                                        <option key={category} value={category}>
                                            {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                                <Button size="sm" variant="plain" onClick={handleSelectAll}>
                                    Select All Filtered
                                </Button>
                                <Button size="sm" variant="plain" onClick={handleSelectNone}>
                                    Deselect All Filtered
                                </Button>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {filteredPermissions.length} permissions found
                                </span>
                            </div>

                            {/* Permissions List */}
                            <div className="max-h-96 overflow-y-auto space-y-4">
                                {Object.entries(groupedPermissions).map(([section, sectionPermissions]) => (
                                    <div key={section} className="space-y-2">
                                        <h4 className="font-medium text-gray-900 dark:text-gray-100 text-sm uppercase tracking-wide border-b border-gray-200 dark:border-gray-600 pb-1">
                                            {section}
                                        </h4>
                                        <div className="space-y-2">
                                            {sectionPermissions.map((permission) => (
                                                <div
                                                    key={permission.id}
                                                    className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                                                >
                                                    <Checkbox
                                                        checked={selectedPermissions.includes(permission.name)}
                                                        onChange={() => handlePermissionToggle(permission.name)}
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                                {permission.name}
                                                            </span>
                                                            <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 text-xs">
                                                                {permission.action}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                            {permission.description}
                                                        </p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="text-xs text-gray-400">Resource: {permission.resource}</span>
                                                            <span className="text-xs text-gray-400">•</span>
                                                            <span className="text-xs text-gray-400">Scope: {permission.scope}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Dialog Footer */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {selectedPermissions.length} permissions selected
                                </span>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="plain"
                                        onClick={() => setShowPermissionDialog(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={() => setShowPermissionDialog(false)}
                                    >
                                        Done
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </Dialog>
        </div>
    )
}

export default PermissionsMultiSelect