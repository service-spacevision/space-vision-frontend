"use client"

import { useState, useEffect } from 'react'
import AdaptiveCard from '@/components/shared/AdaptiveCard'
import Select from '@/components/ui/Select'
import Loading from '@/components/shared/Loading'
import { FormItem } from '@/components/ui/Form'
import { Checkbox } from '@/components/ui/Checkbox'
import Button from '@/components/ui/Button'
import type { SingleValue } from 'react-select'

import { useRoles } from '../_api/useRoles'
import { useUpdateVesselPermissions, useVessels } from '../_api/useVessels'
import type { Role } from '../types'

const VesselPermissionManager = () => {
    const [selectedRole, setSelectedRole] = useState<Role | null>(null)
    const [selectedVessels, setSelectedVessels] = useState<Set<string>>(new Set())

    const { data: roles = [], isLoading: isRolesLoading } = useRoles()
    const { data: vessels = [], isLoading: isVesselsLoading } = useVessels(
        selectedRole?.id.toString()
    )
    const { mutate: updatePermissions, isPending: isUpdating } =
        useUpdateVesselPermissions(selectedRole?.id.toString())

    const handleRoleChange = (value: SingleValue<Role>) => {
        setSelectedRole(value)
        // Reset selections when role changes
        if (!value) {
            setSelectedVessels(new Set())
        }
    }

    // Update selected vessels when vessels data changes
    useEffect(() => {
        if (selectedRole && vessels.length > 0) {
            setSelectedVessels(new Set(
                vessels
                    .filter(v => v.isAllowed === 1)
                    .map(v => v.id.toString())
            ))
        }
    }, [vessels, selectedRole])

    const handleSelectAll = () => {
        if (vessels.length === selectedVessels.size) {
            setSelectedVessels(new Set())
        } else {
            setSelectedVessels(new Set(vessels.map(v => v.id.toString())))
        }
    }

    const handleClearAll = () => {
        setSelectedVessels(new Set())
    }

    const handleUpdateAccess = () => {
        if (!selectedRole) return
        updatePermissions({ 
            vesselIds: Array.from(selectedVessels).map(Number) 
        })
    }

    const sortedVessels = [...vessels].sort((a, b) => 
        a.vesselName.localeCompare(b.vesselName)
    )

    return (
        <div className="flex flex-col gap-6">
            <AdaptiveCard>
                <div className="flex flex-col gap-6">
                    <div>
                        <h5 className="text-base font-semibold mb-4">Permission Configuration</h5>
                        <FormItem 
                            label="Select Role:"
                            className="lg:w-64"
                        >
                            <Select
                                placeholder="Select a role"
                                options={roles}
                                onChange={handleRoleChange}
                                value={selectedRole}
                                getOptionLabel={(option: Role) => option.displayName || option.name}
                                getOptionValue={(option: Role) => option.id.toString()}
                                isLoading={isRolesLoading}
                                className='cursor-pointer'
                                
                            />
                        </FormItem>
                    </div>

                    {selectedRole && (
                        <>
                            <div className="flex items-center justify-between border-b pb-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-medium">
                                        {selectedVessels.size} of {vessels.length} selected
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={handleSelectAll}
                                            className="text-sm text-primary-600 hover:text-primary-500"
                                        >
                                            • Select All
                                        </button>
                                        <button
                                            onClick={handleClearAll}
                                            className="text-sm text-gray-400 hover:text-gray-600"
                                        >
                                            • Clear All
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-success-500">
                                        {selectedVessels.size === vessels.length && 'All vessels selected'}
                                    </span>
                                    <Button
                                        variant="solid"
                                        loading={isUpdating}
                                        onClick={handleUpdateAccess}
                                        disabled={isVesselsLoading}
                                    >
                                        Update Access
                                    </Button>
                                </div>
                            </div>

                            {isVesselsLoading ? (
                                <div className="min-h-[200px] flex items-center justify-center">
                                    <Loading loading={true} />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {sortedVessels.map((vessel) => {
                                        const isChecked = selectedVessels.has(vessel.id.toString())
                                        const handleToggle = () => {
                                            const newSelected = new Set(selectedVessels)
                                            if (!isChecked) {
                                                newSelected.add(vessel.id.toString())
                                            } else {
                                                newSelected.delete(vessel.id.toString())
                                            }
                                            setSelectedVessels(newSelected)
                                        }
                                        
                                        return (
                                            <div
                                                key={vessel.id}
                                                className="relative rounded-lg border border-gray-200 dark:border-gray-600 overflow-hidden cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center p-4"
                                            >
                                                <div 
                                                    className="flex-1 flex items-center"
                                                    onClick={handleToggle}
                                                >
                                                    <Checkbox
                                                        checked={isChecked}
                                                        onChange={handleToggle}
                                                        className="mr-2"
                                                    />
                                                    <span className="select-none">{vessel.vesselName}</span>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}

                            <div className="text-sm text-gray-500">
                                {vessels.length === 0 ? 'No vessels available' : `${vessels.length - selectedVessels.size} disabled`}
                            </div>
                        </>
                    )}
                </div>
            </AdaptiveCard>
        </div>
    )
}

export default VesselPermissionManager