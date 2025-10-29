'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { Card } from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Radio } from '@/components/ui/Radio'
import { Spinner } from '@/components/ui/Spinner'
import { Badge } from '@/components/ui/Badge'
import DataTable from '@/components/shared/DataTable'
import Input from '@/components/ui/Input'
import { HiOutlineEye, HiOutlineWifi, HiOutlineUsers, HiOutlineSearch } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'
import type { MikroTikStatusState, MikroTikUsageData } from '../types'
import type { ColumnDef } from '@/components/shared/DataTable'

import { 
    formatUptime,
    getUsageBadgeColor,
    convertModeToApi,
    formatPercentage
} from '../utils'
import { useMikrotikStatus, useMikrotikVessels } from '../_api/useMikrotik'

export default function MikroTikStatusContainer() {
    const [state, setState] = useState<MikroTikStatusState>({
        selectedVessel: '',
        showStatus: false,
        loading: false,
        error: null,
        usageData: [],
        mode: 'This Session'
    })

    const [searchInput, setSearchInput] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)
    const searchInputRef = useRef<HTMLInputElement>(null)
    const [wasFocused, setWasFocused] = useState(false)

    const {
        data: vesselsData,
        isLoading: loadingVessels
    } = useMikrotikVessels({ all: true })

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput)
        }, 500) // 500ms delay

        return () => clearTimeout(timer)
    }, [searchInput])

    // Reset pagination when search actually changes
    useEffect(() => {
        setCurrentPage(1)
    }, [debouncedSearch])

    // Preserve focus after re-renders
    useEffect(() => {
        if (wasFocused && searchInputRef.current && document.activeElement !== searchInputRef.current) {
            searchInputRef.current.focus()
        }
    })

    // MikroTik status query
    const {
        data: mikrotikData,
        isLoading: loadingMikrotik,
        error: mikrotikError,
        refetch: refetchMikrotik
    } = useMikrotikStatus(
        {
            vesselId: state.selectedVessel ? parseInt(state.selectedVessel) : undefined,
            mode: convertModeToApi(state.mode),
            currentPage,
            pageSize,
            username: debouncedSearch || undefined
        },
        state.showStatus // Only enabled when showStatus is true
    )

    // Memoized vessel options
    const vesselOptions = useMemo(() => {
        if (!vesselsData?.success || !vesselsData?.data) {
            return []
        }

        return vesselsData.data.map(vessel => ({
            value: vessel.id.toString(),
            label: vessel.vesselName || `Vessel ${vessel.id}`
        }))
    }, [vesselsData])

    const handleVesselSelect = (value: string) => {
        setState(prev => ({
            ...prev,
            selectedVessel: value,
            showStatus: false
        }))
        setCurrentPage(1) // Reset pagination when vessel changes
    }

    const handleModeChange = (value: string) => {
        setState(prev => ({
            ...prev,
            mode: value as 'This Session' | 'All Time'
        }))
        setCurrentPage(1) // Reset pagination when mode changes
    }

    const handleSearchChange = (value: string) => {
        setSearchInput(value)
    }

    const handlePageSizeChange = (newPageSize: number) => {
        setPageSize(newPageSize)
        setCurrentPage(1) // Reset to first page when changing page size
    }

    // Handle focus events
    const handleSearchFocus = () => {
        setWasFocused(true)
    }

    const handleSearchBlur = () => {
        setWasFocused(false)
    }

    // Update state when mikrotik data changes
    useEffect(() => {
        if (mikrotikData?.success && mikrotikData.data) {
            setState(prev => ({
                ...prev,
                loading: false,
                showStatus: true,
                usageData: mikrotikData.data,
                error: null
            }))
        } else if (mikrotikError) {
            setState(prev => ({
                ...prev,
                loading: false,
                error: 'Failed to fetch usage data. Please try again.',
                showStatus: false
            }))
        }
    }, [mikrotikData, mikrotikError])

    // Update loading state
    useEffect(() => {
        setState(prev => ({
            ...prev,
            loading: loadingMikrotik
        }))
    }, [loadingMikrotik])

    const handleViewStatus = () => {
        if (!state.selectedVessel) return
        setState(prev => ({ ...prev, showStatus: true }))
        refetchMikrotik()
    }

    // Define columns for DataTable
    const columns = useMemo<ColumnDef<MikroTikUsageData>[]>(() => [
        {
            header: 'User Details',
            accessorKey: 'username',
            enableSorting: true,
            cell: ({ row }) => {
                const user = row.original
                return (
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-deepest dark:text-blue-lightest">
                                {user.username.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100 font-mono">
                                {user.username}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                {user.ip} • {user.mac}
                            </div>
                        </div>
                    </div>
                )
            }
        },
        {
            header: 'Uptime',
            accessorKey: 'uptime',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {formatUptime(row.original.uptime)}
                </div>
            )
        },
        {
            header: 'Upload (MB)',
            accessorKey: 'txMb',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {row.original.txMb.toLocaleString()}
                    </span>
                </div>
            )
        },
        {
            header: 'Download (MB)',
            accessorKey: 'rxMb',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {row.original.rxMb.toLocaleString()}
                    </span>
                </div>
            )
        },
        {
            header: 'Total Used (MB)',
            accessorKey: 'totalUsed',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {(row.original.rxMb + row.original.txMb).toLocaleString()}
                    </span>
                </div>
            )
        },
        {
            header: 'Total Allowed (MB)',
            accessorKey: 'totalAllowedMb',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                        {row.original.totalAllowedMb.toLocaleString()}
                    </span>
                </div>
            )
        },
        {
            header: 'Usage %',
            accessorKey: 'percentageUsed',
            enableSorting: true,
            cell: ({ row }) => (
                <div className="text-center">
                    <Badge className={getUsageBadgeColor(row.original.percentageUsed)}>
                        {formatPercentage(row.original.percentageUsed)}%
                    </Badge>
                </div>
            )
        }
    ], [])

    const selectedVesselLabel = vesselOptions.find(v => v.value === state.selectedVessel)?.label

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-base to-blue-medium rounded-2xl mb-4">
                    <HiOutlineWifi className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-base to-blue-medium bg-clip-text text-transparent mb-2">
                    Smartbox Usage Status
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Monitor real-time bandwidth usage and session details for your vessels
                </p>
            </div>

            {/* Vessel Selection Card */}
            <Card className="overflow-hidden bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 shadow-xl">
                <div className="relative">
                    {/* Header Section with Enhanced Design */}
                    <div className="bg-gradient-to-r from-blue-base to-blue-medium px-8 py-6 rounded-xl">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg">
                                <HiOutlineUsers className="w-7 h-7 text-white" />
                            </div>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold text-white mb-1">
                                    Vessel Configuration
                                </h2>
                                <p className="text-white/90 text-sm">
                                    Configure your vessel and monitoring preferences to view real-time Smartbox usage statistics
                                </p>
                            </div>
                            <div className="hidden md:block">
                                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
                                    <HiOutlineWifi className="w-10 h-10 text-white/80" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-8 space-y-8 bg-gray-50 dark:bg-gray-800">
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Vessel Selection Section */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 bg-blue-base text-white rounded-lg flex items-center justify-center">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                            Vessel Selection
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Choose the vessel to monitor
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="space-y-3">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-blue-base rounded-full"></span>
                                        Select Vessel
                                    </label>
                                    <div className="relative">
                                        <Select
                                            value={vesselOptions.find(option => option.value === state.selectedVessel)}
                                            onChange={(selectedOption) => handleVesselSelect(selectedOption?.value || '')}
                                            options={vesselOptions}
                                            placeholder={loadingVessels ? "🚢 Loading vessels..." : "🚢 Choose a vessel from your fleet..."}
                                            className="w-full"
                                            size="lg"
                                            menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                                            styles={{
                                                menuPortal: (base) => ({ ...base, zIndex: 9999 })
                                            }}
                                            isClearable
                                            isSearchable
                                            isDisabled={loadingVessels}
                                            isLoading={loadingVessels}
                                            noOptionsMessage={() => loadingVessels ? 'Loading vessels...' : 'No vessels found'}
                                            
                                        />
                                        {state.selectedVessel && (
                                            <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                                    <span className="text-sm font-medium text-green-700 dark:text-green-300">
                                                        Vessel selected: {selectedVesselLabel}
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Mode Selection Section */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 bg-blue-medium text-white rounded-lg flex items-center justify-center">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                                            Monitoring Mode
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            Select data time range
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-blue-medium rounded-full"></span>
                                        Time Range
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <div 
                                            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                                                state.mode === 'This Session' 
                                                    ? 'border-blue-base bg-blue-base/5 shadow-md' 
                                                    : 'border-gray-200 dark:border-gray-600 hover:border-blue-lighter hover:bg-blue-base/5 dark:hover:bg-gray-700'
                                            }`}
                                            onClick={() => handleModeChange('This Session')}
                                        >
                                            <Radio
                                                value="This Session"
                                                checked={state.mode === 'This Session'}
                                                onChange={(value) => handleModeChange(value)}
                                                className="absolute top-3 right-3"
                                            />
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-base text-white rounded-lg flex items-center justify-center">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                        </svg>
                                                    </div>
                                                    <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                                                        Current Session
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    Real-time active connections
                                                </p>
                                            </div>
                                        </div>

                                        <div 
                                            className={`relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                                                state.mode === 'All Time' 
                                                    ? 'border-blue-base bg-blue-base/5 shadow-md' 
                                                    : 'border-gray-200 dark:border-gray-600 hover:border-blue-lighter hover:bg-blue-base/5 dark:hover:bg-gray-700'
                                            }`}
                                            onClick={() => handleModeChange('All Time')}
                                        >
                                            <Radio
                                                value="All Time"
                                                checked={state.mode === 'All Time'}
                                                onChange={(value) => handleModeChange(value)}
                                                className="absolute top-3 right-3"
                                            />
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-8 h-8 bg-blue-medium text-white rounded-lg flex items-center justify-center">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                        </svg>
                                                    </div>
                                                    <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                                                        All Time
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    Complete usage history
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Section */}
                        <div className="border-t border-gray-200 dark:border-gray-600 pt-6 bg-white dark:bg-gray-900 rounded-b-lg -m-8 mt-0 p-8">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                                {/* Status Indicators */}
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${state.selectedVessel ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Vessel: {state.selectedVessel ? 'Selected' : 'Not Selected'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-blue-base"></div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            Mode: {state.mode}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <Button
                                    variant="solid"
                                    size="lg"
                                    onClick={handleViewStatus}
                                    disabled={!state.selectedVessel || state.loading}
                                    className="px-8 py-4 bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter text-white font-semibold shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-200 disabled:transform-none disabled:shadow-lg"
                                    icon={state.loading ? <Spinner size="sm" className="text-white" /> : <HiOutlineEye />}
                                >
                                    {state.loading ? 'Analyzing Data...' : 'View Usage Status'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Error Message */}
            <AnimatePresence>
                {state.error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <Card className="p-4 bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
                            <p className="text-red-700 dark:text-red-400 text-center">{state.error}</p>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Usage Data Table */}
            <AnimatePresence>
                {state.showStatus && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <Card className="p-6">
                            <div className="space-y-6">
                                {/* Table Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-blue-lightest dark:bg-blue-deepest rounded-lg flex items-center justify-center">
                                            <HiOutlineWifi className="w-5 h-5 text-blue-deepest dark:text-blue-lightest" />
                                        </div>
                                        <div>
                                            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                                Current Session Usage ({mikrotikData?.data?.length || 0})
                                            </h2>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                                {selectedVesselLabel} • {state.mode}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="relative">
                                            <Input
                                                ref={searchInputRef}
                                                type="text"
                                                placeholder="Search users..."
                                                value={searchInput}
                                                onChange={(e) => handleSearchChange(e.target.value)}
                                                onFocus={handleSearchFocus}
                                                onBlur={handleSearchBlur}
                                                className="pl-10 w-64"
                                                disabled={state.loading}
                                            />
                                            <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                        </div>
                                    </div>
                                </div>

                                {/* DataTable */}
                                <DataTable
                                    columns={columns}
                                    data={mikrotikData?.data || []}
                                    loading={state.loading}
                                    noData={(mikrotikData?.data?.length || 0) === 0 && !state.loading}
                                    pageSizes={[5, 10, 20, 50]}
                                    pagingData={mikrotikData?.pagination ? {
                                        total: mikrotikData.pagination.total,
                                        pageIndex: mikrotikData.pagination.currentPage,
                                        pageSize: mikrotikData.pagination.pageSize,
                                    } : {
                                        total: mikrotikData?.data?.length || 0,
                                        pageIndex: currentPage,
                                        pageSize: pageSize,
                                    }}
                                    onPaginationChange={(page) => {
                                        setCurrentPage(page)
                                    }}
                                    onSelectChange={handlePageSizeChange}
                                    customNoDataIcon={
                                        <div className="text-center py-12">
                                            <HiOutlineWifi className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" />
                                            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">
                                                No active sessions found
                                            </h3>
                                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                                {searchInput
                                                    ? 'Try adjusting your search criteria.'
                                                    : 'No active MikroTik sessions for this vessel.'
                                                }
                                            </p>
                                        </div>
                                    }
                                />

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-400">
                                    <span>
                                        Showing {mikrotikData?.data?.length || 0} active sessions
                                        {searchInput && ` matching "${searchInput}"`}
                                    </span>
                                    <span>
                                        Last updated: {new Date().toLocaleTimeString()}
                                    </span>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}