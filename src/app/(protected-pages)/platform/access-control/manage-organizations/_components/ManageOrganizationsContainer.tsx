'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineOfficeBuilding } from 'react-icons/hi'
// import AddOrganizationModal from './AddOrganizationModal'
import OrganizationList from './OrganizationList'
import OrganizationAddUserModal from './OrganizationAddUserModal'
import type { Organization } from '../_services/organizationService'
import { useRouter } from 'next/navigation'

export default function ManageOrganizationsContainer() {
    const router = useRouter()
    // const [isFormOpen, setIsFormOpen] = useState(false)
    // const [editingOrganization, setEditingOrganization] = useState<Organization | null>(null)
    // const [formMode, setFormMode] = useState<'create' | 'edit'>('create')
    
    // Add User Modal state
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false)
    const [selectedOrganizationForUser, setSelectedOrganizationForUser] = useState<Organization | null>(null)
    
    // Search and pagination state
    const [searchQuery, setSearchQuery] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)

    const handleCreateNew = () => {
        // setEditingOrganization(null)
        // setFormMode('create')
        // setIsFormOpen(true)
        router.push('/platform/access-control/manage-organizations/create')
    }

    const handleEdit = (organization: Organization) => {
        // setEditingOrganization(organization)
        // setFormMode('edit')
        // setIsFormOpen(true)
        router.push(`/platform/access-control/manage-organizations/edit/${encodeURIComponent(organization.name)}`)
    }

    const handleAddUser = (organization: Organization) => {
        setSelectedOrganizationForUser(organization)
        setIsAddUserModalOpen(true)
    }

    // const handleFormClose = () => {
    //     setIsFormOpen(false)
    //     setEditingOrganization(null)
    // }

    const handleAddUserModalClose = () => {
        setIsAddUserModalOpen(false)
        setSelectedOrganizationForUser(null)
    }

    // const handleFormSuccess = () => {
    //     // Refresh data will be handled by SWR in OrganizationList
    //     // No need to do anything here as the list will auto-refresh
    // }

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
                    <HiOutlineOfficeBuilding className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Organization Management
                </h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Create, manage, and organize your company structure. Define hierarchies, assign subscriptions, 
                    and maintain your organizational relationships in one centralized location.
                </p>
            </motion.div>

            {/* Organization List */}
            <OrganizationList
                onCreateNew={handleCreateNew}
                onEdit={handleEdit}
                onAddUser={handleAddUser}
                searchQuery={searchQuery}
                onSearchChange={handleSearchChange}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
            />

            {/* Organization Form Modal */}
            {/* <AddOrganizationModal
                organization={editingOrganization}
                isOpen={isFormOpen}
                onClose={handleFormClose}
                onSuccess={handleFormSuccess}
                mode={formMode}
            /> */}

            {/* Add User to Organization Modal */}
            <OrganizationAddUserModal
                isOpen={isAddUserModalOpen}
                onClose={handleAddUserModalClose}
                organization={selectedOrganizationForUser}
            />
        </div>
    )
}