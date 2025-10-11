'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineShieldCheck } from 'react-icons/hi'
import AddPermissionModal from './AddPermissionModal'
import PermissionList from './PermissionList'
import { useCreatePermission, useUpdatePermission } from '../_api/usePermission'
import type { Permission, CreatePermissionRequest, UpdatePermissionRequest } from '../types'

export default function PermissionManagementContainer() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingPermission, setEditingPermission] = useState<Permission | null>(null)
    
    // Search and pagination state
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)

    // API mutations
    const createPermissionMutation = useCreatePermission()
    const updatePermissionMutation = useUpdatePermission()

    const handleCreateNew = () => {
        setEditingPermission(null)
        setIsModalOpen(true)
    }

    const handleEdit = (permission: Permission) => {
        setEditingPermission(permission)
        setIsModalOpen(true)
    }

    const handleModalClose = () => {
        setIsModalOpen(false)
        setEditingPermission(null)
    }

    const handlePermissionSubmit = async (data: CreatePermissionRequest) => {
        try {
            await createPermissionMutation.mutateAsync(data)
            console.log('Permission created successfully!')
            handleModalClose()
        } catch (error) {
            console.error('Error creating permission:', error)
        }
    }

    const handlePermissionUpdate = async (data: UpdatePermissionRequest) => {
        try {
            await updatePermissionMutation.mutateAsync(data)
            console.log('Permission updated successfully!')
            handleModalClose()
        } catch (error) {
            console.error('Error updating permission:', error)
        }
    }

    const handleSearchChange = (value: string) => {
        setSearchQuery(value)
        setCurrentPage(1) // Reset to first page when searching
    }

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    const handlePageSizeChange = (size: number) => {
        setPageSize(size)
        setCurrentPage(1) // Reset to first page when changing page size
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-center mb-8"
            >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                    <HiOutlineShieldCheck className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Permission Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Create and manage access permissions for your application. Define what actions users can perform 
                    on different resources and control access levels across your organization.
                </p>
            </motion.div>

            {/* Permission List */}
            <PermissionList
                onCreateNew={handleCreateNew}
                onEdit={handleEdit}
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
            />

            {/* Add/Edit Permission Modal */}
            <AddPermissionModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onSubmit={handlePermissionSubmit}
                onUpdate={handlePermissionUpdate}
                editingPermission={editingPermission}
                loading={createPermissionMutation.isPending || updatePermissionMutation.isPending}
            />
        </div>
    )
}