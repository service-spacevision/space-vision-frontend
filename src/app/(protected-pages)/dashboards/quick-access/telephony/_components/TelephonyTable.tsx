'use client'

import { useMemo, useState } from 'react'
import { useReactTable, getCoreRowModel, getSortedRowModel, flexRender } from '@tanstack/react-table'
import type { ColumnDef, SortingState } from '@tanstack/react-table'
import Table from '@/components/ui/Table'
import Badge from '@/components/ui/Badge'
import Spinner from '@/components/ui/Spinner'
import { TbChevronUp, TbChevronDown } from 'react-icons/tb'
import { TelephonyDID } from '../types'
import { formatDate, getDIDStatus, getStatusColor } from '../utils'

const { Tr, Th, Td, THead, TBody } = Table

interface TelephonyTableProps {
    data: TelephonyDID[]
    loading?: boolean
}

const TelephonyTable = ({ data, loading = false }: TelephonyTableProps) => {
    const [sorting, setSorting] = useState<SortingState>([])

    const columns = useMemo<ColumnDef<TelephonyDID>[]>(
        () => [
            {
                id: 'number',
                header: 'Number',
                accessorKey: 'number',
                cell: ({ row }) => (
                    <div className="font-medium text-gray-900">
                        {row.original.number}
                    </div>
                ),
            },
            {
                id: 'description',
                header: 'Description',
                accessorKey: 'description',
                cell: ({ row }) => (
                    <div className="max-w-xs truncate text-gray-700">
                        {row.original.description}
                    </div>
                ),
            },
            {
                id: 'created',
                header: 'Created',
                accessorKey: 'created',
                cell: ({ row }) => (
                    <div className="text-sm text-gray-600">
                        {formatDate(row.original.created)}
                    </div>
                ),
            },
            {
                id: 'expires',
                header: 'Expires',
                accessorKey: 'expires',
                cell: ({ row }) => (
                    <div className="text-sm text-gray-600">
                        {formatDate(row.original.expires)}
                    </div>
                ),
            },
            {
                id: 'includedChannels',
                header: 'Included Channels',
                accessorKey: 'includedChannels',
                cell: ({ row }) => (
                    <div className="text-sm text-gray-600 text-center">
                        {row.original.includedChannels}
                    </div>
                ),
            },
            {
                id: 'dedicatedChannels',
                header: 'Dedicated Channels',
                accessorKey: 'dedicatedChannels',
                cell: ({ row }) => (
                    <div className="text-sm text-gray-600 text-center">
                        {row.original.dedicatedChannels}
                    </div>
                ),
            },
            {
                id: 'status',
                header: 'Status',
                accessorKey: 'blocked',
                cell: ({ row }) => {
                    const status = getDIDStatus(row.original)
                    const colorClass = getStatusColor(status)
                    
                    return (
                        <Badge 
                            className={`${colorClass} border text-xs font-medium px-2 py-1 rounded-full`}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </Badge>
                    )
                },
            },
        ],
        []
    )

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
        },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        manualSorting: false,
    })

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Spinner size={40} />
            </div>
        )
    }

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <Table className="w-full">
                    <THead className="bg-gray-50">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <Tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <Th 
                                        key={header.id}
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        {header.isPlaceholder ? null : (
                                            <div
                                                className={`flex items-center gap-2 ${
                                                    header.column.getCanSort()
                                                        ? 'cursor-pointer select-none hover:text-gray-700'
                                                        : ''
                                                }`}
                                                onClick={header.column.getToggleSortingHandler()}
                                            >
                                                <span>
                                                    {flexRender(
                                                        header.column.columnDef.header,
                                                        header.getContext()
                                                    )}
                                                </span>
                                                {header.column.getCanSort() && (
                                                    <div className="flex flex-col">
                                                        {header.column.getIsSorted() === 'asc' ? (
                                                            <TbChevronUp className="w-4 h-4 text-blue-600" />
                                                        ) : header.column.getIsSorted() === 'desc' ? (
                                                            <TbChevronDown className="w-4 h-4 text-blue-600" />
                                                        ) : (
                                                            <div className="w-4 h-4 opacity-30">
                                                                <TbChevronUp className="w-3 h-3" />
                                                                <TbChevronDown className="w-3 h-3 -mt-1" />
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </Th>
                                ))}
                            </Tr>
                        ))}
                    </THead>
                    <TBody className="bg-white divide-y divide-gray-200">
                        {table.getRowModel().rows.length === 0 ? (
                            <Tr>
                                <Td colSpan={columns.length} className="px-6 py-12 text-center">
                                    <div className="text-gray-500">
                                        <div className="text-sm">No telephony DIDs found</div>
                                        <div className="text-xs mt-1">Try adjusting your filters</div>
                                    </div>
                                </Td>
                            </Tr>
                        ) : (
                            table.getRowModel().rows.map((row) => (
                                <Tr 
                                    key={row.id} 
                                    className="hover:bg-gray-50 transition-colors duration-200"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <Td 
                                            key={cell.id}
                                            className="px-6 py-4 whitespace-nowrap"
                                        >
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </Td>
                                    ))}
                                </Tr>
                            ))
                        )}
                    </TBody>
                </Table>
            </div>
        </div>
    )
}

export default TelephonyTable
