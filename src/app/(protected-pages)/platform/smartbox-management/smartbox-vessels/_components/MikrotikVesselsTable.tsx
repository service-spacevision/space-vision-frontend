'use client'

import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import {
    Button,
    Card,
    Input,
    Dropdown
} from '@/components/ui'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import DataTable from '@/components/shared/DataTable'
import { ColumnDef } from '@tanstack/react-table'
import { useMikrotikVessels, useDeleteMikrotikVessel, useSyncMikrotikUsers } from '../_api/useMikrotikVessels'
import { useMikrotikVesselsStore } from '../_store'
import { MikrotikVessel, MikrotikVesselFilters } from '../types'
import { HiOutlineDotsVertical, HiPencil, HiTrash, HiSearch, HiServer, HiRefresh } from 'react-icons/hi'
import DeleteMikrotikVesselModal from './DeleteMikrotikVesselModal'
import SyncUsersModal from './SyncUsersModal'
import debounce from 'lodash/debounce'

const MikrotikVesselsTable = () => {
    // Local state for filters
    const [filters, setFilters] = useState<MikrotikVesselFilters>({
        page: 1,
        pageSize: 10,
        vesselName: '',
        routerIp: ''
    })

    // Search input states
    const [vesselNameInput, setVesselNameInput] = useState('')
    const [routerIpInput, setRouterIpInput] = useState('')
    const vesselNameInputRef = useRef<HTMLInputElement>(null)
    const routerIpInputRef = useRef<HTMLInputElement>(null)
    const [wasFocusedVesselName, setWasFocusedVesselName] = useState(false)
    const [wasFocusedRouterIp, setWasFocusedRouterIp] = useState(false)

    // Delete modal state
    const [deleteModalOpen, setDeleteModalOpen] = useState(false)
    const [vesselToDelete, setVesselToDelete] = useState<MikrotikVessel | null>(null)

    // Sync modal state
    const [syncModalOpen, setSyncModalOpen] = useState(false)
    const [syncResult, setSyncResult] = useState<{
        success: boolean
        message: string
        vesselName: string
        syncedCount?: number
    } | null>(null)

    // Store
    const { openEditModal } = useMikrotikVesselsStore()

    // API hooks
    const { data: vesselsData, isLoading } = useMikrotikVessels({
        currentPage: filters.page,
        pageSize: filters.pageSize,
        vesselName: filters.vesselName || undefined,
        routerIp: filters.routerIp || undefined,
    })
    const deleteVesselMutation = useDeleteMikrotikVessel()
    const syncUsersMutation = useSyncMikrotikUsers()

    const vessels = vesselsData?.data || []
    const totalItems = vesselsData?.pagination?.total || 0

    // Debounced search functions
    const debouncedVesselNameSearch = useMemo(
        () => debounce((searchTerm: string) => {
            setFilters(prev => ({ ...prev, vesselName: searchTerm, page: 1 }))
        }, 500),
        []
    )

    const debouncedRouterIpSearch = useMemo(
        () => debounce((searchTerm: string) => {
            setFilters(prev => ({ ...prev, routerIp: searchTerm, page: 1 }))
        }, 500),
        []
    )

    // Update local search inputs when filters change
    useEffect(() => {
        setVesselNameInput(filters.vesselName || '')
        setRouterIpInput(filters.routerIp || '')
    }, [filters.vesselName, filters.routerIp])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocusedVesselName && vesselNameInputRef.current && document.activeElement !== vesselNameInputRef.current) {
            vesselNameInputRef.current.focus()
        }
        if (wasFocusedRouterIp && routerIpInputRef.current && document.activeElement !== routerIpInputRef.current) {
            routerIpInputRef.current.focus()
        }
    })

    // Handle search input changes
    const handleVesselNameInputChange = (value: string) => {
        setVesselNameInput(value)
        debouncedVesselNameSearch(value)
    }

    const handleRouterIpInputChange = (value: string) => {
        setRouterIpInput(value)
        debouncedRouterIpSearch(value)
    }

    // Handle focus events
    const handleVesselNameFocus = () => setWasFocusedVesselName(true)
    const handleVesselNameBlur = () => setWasFocusedVesselName(false)
    const handleRouterIpFocus = () => setWasFocusedRouterIp(true)
    const handleRouterIpBlur = () => setWasFocusedRouterIp(false)

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedVesselNameSearch.cancel()
            debouncedRouterIpSearch.cancel()
        }
    }, [debouncedVesselNameSearch, debouncedRouterIpSearch])

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const handleEditVessel = useCallback((vessel: MikrotikVessel) => {
        openEditModal(vessel)
    }, [openEditModal])

    const handleDeleteVessel = useCallback((vessel: MikrotikVessel) => {
        setVesselToDelete(vessel)
        setDeleteModalOpen(true)
    }, [])

    const handleConfirmDelete = useCallback(async () => {
        if (!vesselToDelete) return

        const vesselName = vesselToDelete.vesselName

        // Show loading toast
        const loadingToastId = toast.push(
            <Notification type="info">
                Deleting Mikrotik vessel &ldquo;{vesselName}&rdquo;...
            </Notification>,
            {
                placement: 'top-center',
            }
        )

        try {
            await deleteVesselMutation.mutateAsync(vesselToDelete.vesselName)
            setDeleteModalOpen(false)
            setVesselToDelete(null)

            // Remove loading toast and show success
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="success">
                    Mikrotik vessel &ldquo;{vesselName}&rdquo; deleted successfully!
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        } catch (error) {
            console.error('Failed to delete vessel:', error)

            // Remove loading toast and show error
            if (loadingToastId) {
                const resolvedId = await loadingToastId
                if (resolvedId) {
                    toast.remove(resolvedId)
                }
            }

            toast.push(
                <Notification type="danger">
                    Failed to delete Mikrotik vessel. Please try again.
                </Notification>,
                {
                    placement: 'top-center',
                }
            )
        }
    }, [vesselToDelete, deleteVesselMutation])

    const handleCloseDeleteModal = useCallback(() => {
        if (!deleteVesselMutation.isPending) {
            setDeleteModalOpen(false)
            setVesselToDelete(null)
        }
    }, [deleteVesselMutation.isPending])

    const handleSyncUsers = useCallback(async (vessel: MikrotikVessel) => {
        const vesselName = vessel.vesselName

        // Open modal with loading state immediately
        setSyncResult({
            success: false,
            message: '',
            vesselName: vesselName
        })
        setSyncModalOpen(true)

        try {
            const response = await syncUsersMutation.mutateAsync(vessel.id.toString())
            
            // Update modal with success result
            setSyncResult({
                success: true,
                message: response.message || 'Users synced successfully!',
                vesselName: vesselName,
                syncedCount: response.data?.syncedCount
            })
        } catch (error: unknown) {
            console.error('Failed to sync users:', error)

            // Update modal with error result
            let errorMessage = 'Failed to sync users. Please try again.'
            if (error && typeof error === 'object' && 'response' in error) {
                const response = error.response as { data?: { message?: string } }
                errorMessage = response.data?.message || errorMessage
            }
            
            setSyncResult({
                success: false,
                message: errorMessage,
                vesselName: vesselName
            })
        }
    }, [syncUsersMutation])

    const handleCloseSyncModal = useCallback(() => {
        setSyncModalOpen(false)
        setSyncResult(null)
    }, [])

    const ActionDropdown = useCallback(({ vessel }: { vessel: MikrotikVessel }) => (
        <Dropdown
            trigger="click"
            placement="bottom-end"
            title={
                <Button
                    variant="plain"
                    size="xs"
                    icon={<HiOutlineDotsVertical />}
                />
            }
        >
            <Dropdown.Item onClick={() => handleSyncUsers(vessel)}>
                <HiRefresh className="mr-2" />
                Sync Users
            </Dropdown.Item>
            <Dropdown.Item onClick={() => handleEditVessel(vessel)}>
                <HiPencil className="mr-2" />
                Edit Vessel
            </Dropdown.Item>
            <Dropdown.Item
                onClick={() => handleDeleteVessel(vessel)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
                <HiTrash className="mr-2" />
                Delete Vessel
            </Dropdown.Item>
        </Dropdown>
    ), [handleEditVessel, handleDeleteVessel, handleSyncUsers])

    const columns = useMemo<ColumnDef<MikrotikVessel>[]>(() => [
        {
            header: 'Vessel Details',
            accessorKey: 'vesselName',
            enableSorting: true,
            cell: ({ row }) => {
                const vessel = row.original
                return (
                    <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                                <HiServer className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                {vessel.vesselName}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                ID: {vessel.id}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Router IP',
            accessorKey: 'routerIp',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm font-mono text-gray-700 dark:text-gray-300">
                    {row.original.routerIp}
                </div>
            )
        },
        {
            header: 'API Port',
            accessorKey: 'apiPort',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm font-mono text-gray-700 dark:text-gray-300">
                    {row.original.apiPort}
                </div>
            )
        },
        {
            header: 'Created',
            accessorKey: 'createdAt',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-700 dark:text-gray-300">
                    {formatDate(row.original.createdAt)}
                </div>
            )
        },
        {
            header: 'Updated',
            accessorKey: 'updatedAt',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-700 dark:text-gray-300">
                    {formatDate(row.original.updatedAt)}
                </div>
            )
        },
        {
            header: () => <div className="text-right">Actions</div>,
            id: 'actions',
            enableSorting: false,
            maxSize: 100,
            cell: ({ row }) => (
                <div className="flex justify-end">
                    <ActionDropdown vessel={row.original} />
                </div>
            )
        }
    ], [ActionDropdown])

    const handlePaginationChange = useCallback((page: number) => {
        setFilters(prev => ({ ...prev, page }))
    }, [])

    const handleSelectChange = useCallback((pageSize: number) => {
        setFilters(prev => ({ ...prev, page: 1, pageSize }))
    }, [])

    return (
        <Card className="p-6">
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                            Mikrotik Vessels ({totalItems})
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manage Mikrotik router configurations and connections
                        </p>
                    </div>
                </div>

                {/* Search Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                    <div className="relative flex-1">
                        <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            ref={vesselNameInputRef}
                            placeholder="Search by vessel name..."
                            value={vesselNameInput}
                            onChange={(e) => handleVesselNameInputChange(e.target.value)}
                            onFocus={handleVesselNameFocus}
                            onBlur={handleVesselNameBlur}
                            className="pl-9 pr-4 py-2"
                        />
                    </div>
                    <div className="relative flex-1">
                        <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <Input
                            ref={routerIpInputRef}
                            placeholder="Search by router IP..."
                            value={routerIpInput}
                            onChange={(e) => handleRouterIpInputChange(e.target.value)}
                            onFocus={handleRouterIpFocus}
                            onBlur={handleRouterIpBlur}
                            className="pl-9 pr-4 py-2"
                        />
                    </div>
                </div>

                {/* DataTable */}
                <DataTable
                    columns={columns}
                    data={vessels}
                    loading={isLoading}
                    noData={vessels.length === 0 && !isLoading}
                    pagingData={{
                        total: totalItems,
                        pageIndex: filters.page,
                        pageSize: filters.pageSize,
                    }}
                    onPaginationChange={handlePaginationChange}
                    onSelectChange={handleSelectChange}
                    customNoDataIcon={
                        <div className="text-center py-12">
                            <HiServer className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                No vessels found
                            </h3>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Try adjusting your filters or add a new vessel
                            </p>
                        </div>
                    }
                />
            </div>

            {/* Delete Mikrotik Vessel Modal */}
            <DeleteMikrotikVesselModal
                isOpen={deleteModalOpen}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
                vessel={vesselToDelete}
                loading={deleteVesselMutation.isPending}
            />

            {/* Sync Users Modal */}
            {syncResult && (
                <SyncUsersModal
                    isOpen={syncModalOpen}
                    onClose={handleCloseSyncModal}
                    success={syncResult.success}
                    message={syncResult.message}
                    vesselName={syncResult.vesselName}
                    syncedCount={syncResult.syncedCount}
                    loading={syncUsersMutation.isPending}
                />
            )}
        </Card>
    )
}

export default MikrotikVesselsTable