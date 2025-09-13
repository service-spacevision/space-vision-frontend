'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui'
import RoleSelector from './RoleSelector'
import GroupGrid from './GroupGrid'
import ActionBar from './ActionBar'
import type { Group, Role } from '../types'

interface GroupPermissionManagerProps {
    initialRoles?: Role[]
    initialGroups?: Group[]
}

const GroupPermissionManager = ({ 
    initialRoles = [], 
    initialGroups = [] 
}: GroupPermissionManagerProps) => {
    const [selectedRole, setSelectedRole] = useState<string>('')
    const [selectedGroups, setSelectedGroups] = useState<string[]>([])
    const [groups, setGroups] = useState<Group[]>(initialGroups)
    const [roles, setRoles] = useState<Role[]>(initialRoles)
    const [loading, setLoading] = useState(false)
    const [saving, setSaving] = useState(false)

    // Mock data for demo purposes
    useEffect(() => {
        if (roles.length === 0) {
            setRoles([
                { id: 'admin', name: 'Admin', description: 'Full system access' },
                { id: 'manager', name: 'Manager', description: 'Management access' },
                { id: 'operator', name: 'Operator', description: 'Operational access' },
                { id: 'viewer', name: 'Viewer', description: 'Read-only access' },
            ])
        }

        if (groups.length === 0) {
            setGroups([
                { id: 'al-mabrouk', name: 'Al Mabrouk', description: 'Al Mabrouk group', enabled: true },
                { id: 'bt-atlantic', name: 'BT Atlantic', description: 'BT Atlantic operations', enabled: true },
                { id: 'bt-alliance', name: 'BT Alliance', description: 'BT Alliance partnership', enabled: true },
                { id: 'bt-aries', name: 'BT Aries', description: 'BT Aries division', enabled: false },
                { id: 'bt-helix', name: 'BT Helix', description: 'BT Helix operations', enabled: true },
                { id: 'bt-jackson', name: 'BT Jackson', description: 'BT Jackson facility', enabled: true },
                { id: 'bt-laborde', name: 'BT Laborde', description: 'BT Laborde operations', enabled: true },
                { id: 'bt-nfe', name: 'BT NFE', description: 'BT NFE division', enabled: true },
                { id: 'bt-third-coast', name: 'BT Third Coast', description: 'Third Coast operations', enabled: true },
                { id: 'blue-tide', name: 'BlueTide', description: 'BlueTide marine services', enabled: true },
                { id: 'crew-terminals', name: 'Crew Terminals', description: 'Crew terminal services', enabled: true },
                { id: 'dmt1', name: 'DMT1', description: 'DMT1 operations', enabled: true },
                { id: 'dmt2', name: 'DMT2', description: 'DMT2 operations', enabled: true },
                { id: 'dilip', name: 'Dilip', description: 'Dilip operations', enabled: true },
                { id: 'jumbo', name: 'Jumbo', description: 'Jumbo marine operations', enabled: true },
                { id: 'kiran', name: 'Kiran', description: 'Kiran services', enabled: true },
                { id: 'marine-solutions-ab', name: 'Marine Solutions AB', description: 'Marine Solutions AB', enabled: true },
                { id: 'opus', name: 'OPUS', description: 'OPUS systems', enabled: false },
                { id: 'oceanic', name: 'Oceanic', description: 'Oceanic operations', enabled: true },
                { id: 'qinghai', name: 'Qinghai', description: 'Qinghai operations', enabled: true },
                { id: 'shanghai-viii', name: 'Shanghai VIII', description: 'Shanghai VIII vessel', enabled: true },
                { id: 'space-vision', name: 'Space Vision', description: 'Space Vision technologies', enabled: true },
                { id: 'yns', name: 'YNS', description: 'YNS services', enabled: true },
                { id: 'unassigned', name: 'unassigned', description: 'Unassigned groups', enabled: true },
            ])
        }
    }, [roles.length, groups.length])

    // Load selected groups based on role
    useEffect(() => {
        if (selectedRole) {
            setLoading(true)
            // Simulate API call
            setTimeout(() => {
                // Mock selected groups for admin role
                if (selectedRole === 'admin') {
                    setSelectedGroups([
                        'al-mabrouk', 'bt-atlantic', 'bt-alliance', 'bt-aries', 'bt-helix',
                        'bt-jackson', 'bt-laborde', 'bt-nfe', 'bt-third-coast', 'blue-tide',
                        'crew-terminals', 'dmt1', 'dmt2', 'dilip', 'jumbo', 'kiran',
                        'marine-solutions-ab', 'oceanic', 'qinghai', 'shanghai-viii',
                        'space-vision', 'yns', 'unassigned'
                    ])
                } else {
                    setSelectedGroups(['space-vision', 'unassigned'])
                }
                setLoading(false)
            }, 500)
        } else {
            setSelectedGroups([])
        }
    }, [selectedRole])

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
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            // Here you would make the actual API call
            console.log('Saving permissions:', {
                role: selectedRole,
                groups: selectedGroups
            })
            
            // Show success notification
            // You can add a toast notification here
        } catch (error) {
            console.error('Error saving permissions:', error)
            // Show error notification
        } finally {
            setSaving(false)
        }
    }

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
                                loading={loading}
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
                            loading={loading}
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
                            Select a Role
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                            Choose a role from the dropdown above to configure group access permissions
                        </p>
                    </div>
                )}
            </Card>
        </div>
    )
}

export default GroupPermissionManager