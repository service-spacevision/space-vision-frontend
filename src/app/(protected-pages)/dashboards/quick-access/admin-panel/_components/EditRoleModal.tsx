'use client'

import { useState, useEffect } from 'react'
import { Dialog, Button, Select, FormItem, FormContainer } from '@/components/ui'
import { useAdminPanelStore } from '../_store'
import type { UserRole } from '../types'

type SelectOption = {
    value: string
    label: string
}

const EditRoleModal = () => {
    const { 
        isEditRoleModalOpen, 
        closeEditRoleModal, 
        selectedUser, 
        updateUser, 
        isLoading 
    } = useAdminPanelStore()
    
    const [selectedRole, setSelectedRole] = useState<UserRole>(selectedUser?.role || 'team')
    const [error, setError] = useState<string>('')

    const roleOptions: SelectOption[] = [
        { value: 'admin', label: 'Administrator' },
        { value: 'team', label: 'Team Member' },
        { value: 'dmt', label: 'DMT' },
    ]

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!selectedUser) {
            setError('No user selected')
            return
        }

        if (selectedRole === selectedUser.role) {
            setError('Please select a different role')
            return
        }

        await updateUser({ 
            id: selectedUser.id, 
            role: selectedRole 
        })
        
        closeEditRoleModal()
    }

    const handleRoleChange = (option: SelectOption | null) => {
        const value = option?.value as UserRole || 'team'
        setSelectedRole(value)
        setError('')
    }

    const handleClose = () => {
        setError('')
        closeEditRoleModal()
    }

    // Reset role when modal opens
    useEffect(() => {
        if (isEditRoleModalOpen && selectedUser) {
            setSelectedRole(selectedUser.role)
        }
    }, [isEditRoleModalOpen, selectedUser])

    if (!selectedUser) return null

    return (
        <Dialog
            isOpen={isEditRoleModalOpen}
            onClose={handleClose}
            width={450}
        >
            <div className="p-6">
                <div className="mb-6">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Change User Role
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Update role for <span className="font-medium">{selectedUser.email}</span>
                    </p>
                </div>

                <FormContainer>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <FormItem
                            label="Current Role"
                        >
                            <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                                    {selectedUser.role}
                                </span>
                            </div>
                        </FormItem>

                        <FormItem
                            label="New Role"
                            invalid={!!error}
                            errorMessage={error}
                        >
                            <Select
                                instanceId="edit-user-role"
                                placeholder="Select new role"
                                value={roleOptions.find(opt => opt.value === selectedRole) || null}
                                onChange={handleRoleChange}
                                options={roleOptions}
                                isDisabled={isLoading}
                                menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                styles={{
                                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                                    menu: (base) => ({ ...base, zIndex: 9999 })
                                }}
                            />
                        </FormItem>

                        <div className="flex justify-end space-x-3 pt-4">
                            <Button
                                type="button"
                                variant="default"
                                onClick={handleClose}
                                disabled={isLoading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="solid"
                                loading={isLoading}
                                disabled={isLoading || selectedRole === selectedUser.role}
                            >
                                Update Role
                            </Button>
                        </div>
                    </form>
                </FormContainer>
            </div>
        </Dialog>
    )
}

export default EditRoleModal
