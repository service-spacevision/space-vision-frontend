'use client'

import { useMemo, useState } from 'react'
import Card from '@/components/ui/Card'
import DataTable from '@/components/shared/DataTable'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Notification from '@/components/ui/Notification'
import toast from '@/components/ui/toast'
import { HiEye, HiEyeOff, HiClipboard, HiDownload, HiFilter } from 'react-icons/hi'
import type { ColumnDef } from '@/components/shared/DataTable'
import type { StoredPin, PaginationData } from '../types'

interface PinTableProps {
    pins: StoredPin[]
    paginationInfo: PaginationData
    onTogglePasswordVisibility: (pinId: string) => void
    visiblePasswords: Set<string>
    onPageChange: (page: number) => void
    onPageSizeChange: (pageSize: number) => void
}

const PinTable = ({ 
    pins, 
    paginationInfo, 
    onTogglePasswordVisibility, 
    visiblePasswords,
    onPageChange,
    onPageSizeChange
}: PinTableProps) => {
    const [filterVessel, setFilterVessel] = useState<string>('')

    const filteredPins = useMemo(() => {
        if (!filterVessel) return pins
        return pins.filter(pin => 
            pin.vesselName.toLowerCase().includes(filterVessel.toLowerCase()) ||
            pin.vesselKITP.toLowerCase().includes(filterVessel.toLowerCase())
        )
    }, [pins, filterVessel])

    const copyToClipboard = async (text: string, type: string) => {
        try {
            await navigator.clipboard.writeText(text)
            toast.push(
                <Notification title="Copied!" type="success">
                    {type} copied to clipboard
                </Notification>
            )
        } catch (err) {
            console.error('Failed to copy: ', err)
            toast.push(
                <Notification title="Error" type="danger">
                    Failed to copy to clipboard
                </Notification>
            )
        }
    }

    const exportToCSV = () => {
        const headers = ['Vessel Name', 'Vessel KITP', 'Username', 'Password', 'Created At']
        const csvContent = [
            headers.join(','),
            ...pins.map(pin => [
                pin.vesselName,
                pin.vesselKITP,
                pin.username,
                pin.password,
                pin.createdAt.toISOString()
            ].join(','))
        ].join('\n')

        const blob = new Blob([csvContent], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `pins-${new Date().toISOString().split('T')[0]}.csv`
        a.click()
        window.URL.revokeObjectURL(url)
    }

    const columns: ColumnDef<StoredPin>[] = useMemo(() => [
        {
            header: 'Vessel Info',
            accessorKey: 'vesselName',
            cell: ({ row }) => (
                <div className="space-y-1">
                    <div className="font-medium text-gray-900">{row.original.vesselName}</div>
                    <div className="text-sm text-gray-500 font-mono">{row.original.vesselKITP}</div>
                </div>
            ),
        },
        {
            header: 'Username',
            accessorKey: 'username',
            cell: ({ row }) => (
                <div className="flex items-center gap-2">
                    <Badge 
                        className="font-mono text-sm border border-gray-300"
                        innerClass="bg-blue-50 text-blue-800"
                        content={row.original.username}
                    />
                    <Button
                        size="xs"
                        variant="plain"
                        shape="circle"
                        icon={<HiClipboard />}
                        onClick={() => copyToClipboard(row.original.username, 'Username')}
                        className="hover:bg-blue-50 hover:text-blue-600"
                    />
                </div>
            ),
        },
        {
            header: 'Password',
            accessorKey: 'password',
            cell: ({ row }) => {
                const pin = row.original
                const isVisible = visiblePasswords.has(pin.id)
                
                return (
                    <div className="flex items-center gap-2">
                        <Badge 
                            className={`font-mono text-sm min-w-[80px] border ${isVisible ? 'border-green-300' : 'border-gray-300'}`}
                            innerClass={isVisible ? 'bg-green-50 text-green-800' : 'bg-gray-50 text-gray-800'}
                            content={isVisible ? pin.password : '••••••••'}
                        />
                        <Button
                            size="xs"
                            variant="plain"
                            shape="circle"
                            icon={isVisible ? <HiEyeOff /> : <HiEye />}
                            onClick={() => onTogglePasswordVisibility(pin.id)}
                            className="hover:bg-gray-50"
                        />
                        {isVisible && (
                            <Button
                                size="xs"
                                variant="plain"
                                shape="circle"
                                icon={<HiClipboard />}
                                onClick={() => copyToClipboard(pin.password, 'Password')}
                                className="hover:bg-blue-50 hover:text-blue-600"
                            />
                        )}
                    </div>
                )
            },
        },
        {
            header: 'Created',
            accessorKey: 'createdAt',
            cell: ({ row }) => {
                const date = row.original.createdAt
                return (
                    <div className="text-sm">
                        <div className="text-gray-900">{date.toLocaleDateString()}</div>
                        <div className="text-gray-500">{date.toLocaleTimeString()}</div>
                    </div>
                )
            },
        },
    ], [onTogglePasswordVisibility, visiblePasswords])

    return (
        <Card>
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                        <div className="bg-green-100 p-2 rounded-lg">
                            📊
                        </div>
                        Stored PINs
                    </h2>
                    <p className="text-gray-600">
                        Showing {filteredPins.length} of {paginationInfo.total} PIN{paginationInfo.total !== 1 ? 's' : ''} 
                        {filterVessel && ' (filtered)'}
                        {paginationInfo.total > paginationInfo.pageSize && (
                            <span> • Page {paginationInfo.page} of {Math.ceil(paginationInfo.total / paginationInfo.pageSize)}</span>
                        )}
                    </p>
                </div>
                
                <div className="flex gap-2">
                    {pins.length > 0 && (
                        <Button
                            size="sm"
                            variant="plain"
                            icon={<HiDownload />}
                            onClick={exportToCSV}
                            className="text-gray-600 hover:text-gray-800"
                        >
                            Export CSV
                        </Button>
                    )}
                </div>
            </div>

            {/* Filter */}
            {pins.length > 5 && (
                <div className="mb-4">
                    <div className="relative">
                        <HiFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Filter by vessel name or KITP..."
                            value={filterVessel}
                            onChange={(e) => setFilterVessel(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            )}

            <DataTable<StoredPin>
                columns={columns}
                data={filteredPins}
                pagingData={{
                    total: paginationInfo.total,
                    pageIndex: paginationInfo.page, // DataTable expects 1-based indexing for currentPage in Pagination component
                    pageSize: paginationInfo.pageSize,
                }}
                onPaginationChange={(page) => {
                    // DataTable's Pagination component already provides 1-based page numbers
                    if (page !== paginationInfo.page) {
                        onPageChange(page)
                    }
                }}
                onSelectChange={(pageSize) => {
                    if (pageSize !== paginationInfo.pageSize) {
                        onPageSizeChange(pageSize)
                    }
                }}
            />
        </Card>
    )
}

export default PinTable
