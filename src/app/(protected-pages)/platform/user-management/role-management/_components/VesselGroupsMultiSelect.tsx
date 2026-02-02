'use client'

import { useState, useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Dialog } from '@/components/ui/Dialog'
import { Spinner } from '@/components/ui/Spinner'
import { HiOutlineSearch, HiOutlineCollection, HiOutlineX, HiOutlineShieldCheck } from 'react-icons/hi'
import { useVesselGroups } from '../_api/useRoles'
import { useRoleManagementStore } from '../_store/roleManagementStore'

interface VesselGroupsMultiSelectProps {
    selectedVesselGroups: number[]
    onVesselGroupsChange: (vesselGroups: number[]) => void
}

const VesselGroupsMultiSelect = ({ selectedVesselGroups, onVesselGroupsChange }: VesselGroupsMultiSelectProps) => {
    const [searchInput, setSearchInput] = useState('')
    const { showVesselGroupDialog, setShowVesselGroupDialog } = useRoleManagementStore()
    
    const { data: vesselGroups = [], isLoading } = useVesselGroups()

    // Filter vessel groups based on search
    const filteredVesselGroups = useMemo(() => {
        if (!searchInput.trim()) return vesselGroups
        
        const search = searchInput.toLowerCase()
        return vesselGroups.filter(group =>
            group.groupName.toLowerCase().includes(search)
        )
    }, [vesselGroups, searchInput])

    const handleVesselGroupToggle = (vesselGroupId: number) => {
        const newVesselGroups = selectedVesselGroups.includes(vesselGroupId)
            ? selectedVesselGroups.filter(id => id !== vesselGroupId)
            : [...selectedVesselGroups, vesselGroupId]
        
        onVesselGroupsChange(newVesselGroups)
    }

    const handleSelectAll = () => {
        const allVesselGroupIds = filteredVesselGroups.map(group => group.id)
        const newVesselGroups = [...new Set([...selectedVesselGroups, ...allVesselGroupIds])]
        onVesselGroupsChange(newVesselGroups)
    }

    const handleSelectNone = () => {
        const filteredVesselGroupIds = filteredVesselGroups.map(group => group.id)
        const newVesselGroups = selectedVesselGroups.filter(id => !filteredVesselGroupIds.includes(id))
        onVesselGroupsChange(newVesselGroups)
    }

    const handleRemoveVesselGroup = (vesselGroupId: number) => {
        onVesselGroupsChange(selectedVesselGroups.filter(id => id !== vesselGroupId))
    }

    const selectedVesselGroupObjects = vesselGroups.filter(group => selectedVesselGroups.includes(group.id))

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Vessel Groups
                    </label>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Select which vessel groups this role can access
                    </p>
                </div>
                <Button
                    type='button'
                    size="sm"
                    onClick={() => setShowVesselGroupDialog(true)}
                    icon={<HiOutlineCollection />}
                >
                    Manage Access
                </Button>
            </div>

            {/* Selected Vessel Groups Display */}
            {/* {selectedVesselGroups.length > 0 && (
                <Card className="p-4 bg-green-50 dark:bg-green-950/20">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-green-900 dark:text-green-100">
                            Accessible Vessel Groups ({selectedVesselGroups.length})
                        </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {selectedVesselGroupObjects.map((group) => (
                            <Badge
                                key={group.id}
                                className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300 flex items-center gap-1"
                            >
                                {group.groupName}
                                <button
                                    onClick={() => handleRemoveVesselGroup(group.id)}
                                    className="ml-1 hover:bg-green-200 dark:hover:bg-green-800 rounded-full p-0.5"
                                >
                                    <HiOutlineX className="w-3 h-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                </Card>
            )} */}

            {selectedVesselGroups.length > 0 ? (
                            <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                            <HiOutlineShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                                                Active Permissions
                                            </h4>
                                            <p className="text-xs text-blue-700 dark:text-blue-300">
                                                {selectedVesselGroups.length} vessel group{selectedVesselGroups.length !== 1 ? 's' : ''} assigned
                                            </p>
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="plain"
                                        type='button'
                                        onClick={() => setShowVesselGroupDialog(true)}
                                        className="text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-100"
                                    >
                                        Edit
                                    </Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {selectedVesselGroupObjects.map((group) => (
                                        <Badge
                                            key={group.id}
                                            className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300 flex items-center gap-1"
                                        >
                                            {group.groupName}
                                            <button
                                                onClick={() => handleRemoveVesselGroup(group.id)}
                                                className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
                                            >
                                                <HiOutlineX className="w-3 h-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        ) : (
                            <Card className="p-8 bg-gray-50 dark:bg-gray-800/50 border-dashed border-2 border-gray-200 dark:border-gray-700">
                                <div className="text-center">
                                    <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full w-fit mx-auto mb-4">
                                        <HiOutlineShieldCheck className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                                    </div>
                                    <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        No group assigned
                                    </h4>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                                        This role currently has no vessel group access. Click Manage Access to assign vessel groups.
                                    </p>
                                        <Button
                                            type='button'
                                            size="sm"
                                            onClick={() => setShowVesselGroupDialog(true)}
                                            icon={<HiOutlineShieldCheck />}
                                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200"
                                        >
                                            Manage Access
                                        </Button>
                                </div>
                            </Card>
                        )}

            {/* Vessel Group Selection Dialog */}
            <Dialog
                isOpen={showVesselGroupDialog}
                onClose={() => setShowVesselGroupDialog(false)}
                className="max-w-2xl"
            >
                <div className="space-y-6">
                    <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            Select Vessel Groups
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Choose which vessel groups this role can access
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Spinner size="lg" />
                        </div>
                    ) : (
                        <>
                            {/* Search Controls */}
                            <div className="relative">
                                <Input
                                    type="text"
                                    placeholder="Search vessel groups..."
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    className="pl-10"
                                />
                                <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                                <Button size="sm" variant="plain" onClick={handleSelectAll}>
                                    Select All
                                </Button>
                                <Button size="sm" variant="plain" onClick={handleSelectNone}>
                                    Deselect All
                                </Button>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    {filteredVesselGroups.length} groups found
                                </span>
                            </div>

                            {/* Vessel Groups List */}
                            <div className="max-h-96 overflow-y-auto space-y-2">
                                {filteredVesselGroups.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <HiOutlineCollection className="w-8 h-8 text-gray-400" />
                                        </div>
                                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                                            No vessel groups found
                                        </h3>
                                        <p className="text-gray-500 dark:text-gray-400">
                                            {searchInput ? 'Try adjusting your search terms.' : 'No vessel groups are available.'}
                                        </p>
                                    </div>
                                ) : (
                                    filteredVesselGroups.map((group) => (
                                        <div
                                            key={group.id}
                                            className="flex items-center space-x-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                                        >
                                            <Checkbox
                                                checked={selectedVesselGroups.includes(group.id)}
                                                onChange={() => handleVesselGroupToggle(group.id)}
                                            />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                        {group.groupName}
                                                    </span>
                                                    <Badge className="bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 text-xs">
                                                        ID: {group.id}
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                                    Created: {new Date(group.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Dialog Footer */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {selectedVesselGroups.length} vessel groups selected
                                </span>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="plain"
                                        onClick={() => setShowVesselGroupDialog(false)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        onClick={() => setShowVesselGroupDialog(false)}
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

export default VesselGroupsMultiSelect