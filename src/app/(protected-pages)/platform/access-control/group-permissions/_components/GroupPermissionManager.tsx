'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui'
import toast from '@/components/ui/toast'
import Notification from '@/components/ui/Notification'
import RoleSelector from './RoleSelector'
import GroupGrid from './GroupGrid'
import ActionBar from './ActionBar'
import { 
    useUserRoles, 
    useGroupAccessByRole, 
    useUpdateGroupAccess 
} from '../_api/useRoles'
import type { Group, Role, GroupAccess } from '../types'

interface GroupPermissionManagerProps {
    initialRoles?: Role[]
    initialGroups?: Group[]
}

const GroupPermissionManager = ({}: GroupPermissionManagerProps) => {
    const [selectedRole, setSelectedRole] = useState<string>('')
    const [selectedGroups, setSelectedGroups] = useState<string[]>([])
    const [groups, setGroups] = useState<Group[]>([])
    const [roles, setRoles] = useState<Role[]>([])
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    // Fetch roles and group access data
    const { data: rolesData, isLoading: rolesLoading } = useUserRoles()
    const { 
        data: groupAccessData, 
        isLoading: groupAccessLoading 
    } = useGroupAccessByRole(
        parseInt(selectedRole), 
        !!selectedRole
    )
    
    // Mutations
    const updateGroupAccessMutation = useUpdateGroupAccess()

    // Transform GroupAccess to Group interface
    const transformGroupAccessToGroups = (groupAccess: GroupAccess[]): Group[] => {
        return groupAccess.map(ga => ({
            id: ga.id.toString(),
            name: ga.groupName,
            description: `Group ID: ${ga.id}`,
            enabled: true // All groups from API are considered enabled
        }))
    }

    // Set roles from API
    useEffect(() => {
        if (rolesData?.success && rolesData.data) {
            setRoles(rolesData.data)
            
            // Auto-select admin role by default
            const adminRole = rolesData.data.find(role => 
                role.name.toLowerCase() === 'admin' || 
                role.displayName.toLowerCase().includes('admin')
            )
            if (adminRole && !selectedRole) {
                setSelectedRole(adminRole.id.toString())
            }
        }
    }, [rolesData, selectedRole])

    // Set groups and selected groups from group access data
    useEffect(() => {
        if (groupAccessData?.success && groupAccessData.data) {
            setLoading(true)
            
            // Transform and set all groups
            const transformedGroups = transformGroupAccessToGroups(groupAccessData.data)
            setGroups(transformedGroups)
            
            // Get the allowed group IDs from the API response
            const allowedGroupIds = groupAccessData.data
                .filter(ga => ga.isAllowed === 1)
                .map(ga => ga.id.toString())
            
            setSelectedGroups(allowedGroupIds)
            setLoading(false)
        } else if (selectedRole && !groupAccessLoading) {
            // If no data and not loading, assume no groups are selected
            setSelectedGroups([])
            setGroups([])
        }
    }, [groupAccessData, selectedRole, groupAccessLoading])

    const handleRoleChange = (roleId: string) => {
        setSelectedRole(roleId)
    }

    const handleGroupToggle = (groupId: string) => {
        setSelectedGroups(prev => 
            prev.includes(groupId) 
                ? prev.filter(id => id !== groupId)
                : [...prev, groupId]
        )
    }

    const handleSelectAll = () => {
        const enabledGroups = groups.filter(group => group.enabled).map(group => group.id)
        setSelectedGroups(enabledGroups)
    }

    const handleSelectNone = () => {
        setSelectedGroups([])
    }

    const handleSave = async () => {
        if (!selectedRole) return

        setSaving(true)
        try {
            // Convert selected group IDs from strings to numbers
            const groupIds = selectedGroups.map(id => parseInt(id))
            
            await updateGroupAccessMutation.mutateAsync({
                roleId: parseInt(selectedRole),
                data: { groupIds }
            })
            
            // Success toast notification
            toast.push(
                <Notification
                    title="Success"
                    type="success"
                >
                    Group access permissions have been updated successfully.
                </Notification>
            )
            
            console.log('Group access updated successfully')
        } catch (error) {
            console.error('Error saving group access:', error)
            
            // Error toast notification
            toast.push(
                <Notification
                    title="Error"
                    type="danger"
                >
                    Failed to update group access permissions. Please try again.
                </Notification>
            )
        } finally {
            setSaving(false)
        }
    }

    const isDataLoading = rolesLoading || groupAccessLoading || loading

    return (
        <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                        Manage Group Access per Role
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        Configure which groups each role can access
                    </p>
                </div>
            </div>

            <Card 
                className="overflow-hidden"
                header={{
                    content: (
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <h2 className="text-lg font-semibold">Permission Configuration</h2>
                            <RoleSelector
                                roles={roles}
                                selectedRole={selectedRole}
                                onRoleChange={handleRoleChange}
                                loading={isDataLoading}
                            />
                        </div>
                    )
                }}
            >
                {selectedRole ? (
                    <div className="space-y-6">
                        <ActionBar
                            selectedCount={selectedGroups.length}
                            totalCount={groups.filter(g => g.enabled).length}
                            onSelectAll={handleSelectAll}
                            onSelectNone={handleSelectNone}
                            onSave={handleSave}
                            saving={saving}
                            disabled={!selectedRole}
                        />
                        
                        <GroupGrid
                            groups={groups}
                            selectedGroups={selectedGroups}
                            onGroupToggle={handleGroupToggle}
                            loading={isDataLoading}
                        />
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                            {isDataLoading ? 'Loading...' : 'Select a Role'}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                            {isDataLoading 
                                ? 'Loading roles and groups data...'
                                : 'Choose a role from the dropdown above to configure group access permissions'
                            }
                        </p>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default GroupPermissionManager
