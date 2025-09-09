'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Dialog from '@/components/ui/Dialog'
import Input from '@/components/ui/Input'
import { HiOutlinePlus } from 'react-icons/hi'

interface AddGroupFormData {
    name: string
}

interface AddGroupModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: AddGroupFormData) => void
    loading?: boolean
}

export default function AddGroupModal({
    isOpen,
    onClose,
    onSubmit,
    loading = false
}: AddGroupModalProps) {
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    const handleInputChange = (value: string) => {
        setName(value)
        // Clear error when user starts typing
        if (error) {
            setError('')
        }
    }

    const validateForm = (): boolean => {
        if (!name.trim()) {
            setError('Group name is required')
            return false
        } else if (name.length < 2) {
            setError('Group name must be at least 2 characters')
            return false
        }
        return true
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (validateForm()) {
            onSubmit({ name: name.trim() })
            // Reset form on successful submission
            setName('')
            setError('')
        }
    }

    const handleClose = () => {
        // Reset form when closing
        setName('')
        setError('')
        onClose()
    }

    return (
        <Dialog
            isOpen={isOpen}
            onRequestClose={handleClose}
            width={600}
            closable={!loading}
        >
            <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <HiOutlinePlus className="text-primary text-xl" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                            Create New Group
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Add a new vessel group to organize your fleet
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Group Name */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Group Name *
                        </label>
                        <Input
                            type="text"
                            placeholder="Enter group name"
                            value={name}
                            onChange={(e) => handleInputChange(e.target.value)}
                            invalid={!!error}
                            disabled={loading}
                        />
                        {error && (
                            <p className="text-red-500 text-xs mt-1">{error}</p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <Button
                            type="button"
                            variant="plain"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="solid"
                            loading={loading}
                            disabled={loading}
                        >
                            {loading ? 'Creating Group...' : 'Create Group'}
                        </Button>
                    </div>
                </form>
            </div>
        </Dialog>
    )
}
