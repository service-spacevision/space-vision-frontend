'use client'

import { Table } from '@/components/ui/Table'
import { Card } from '@/components/ui/Card'
import type { VesselData } from '../types'

interface UsageSummaryTableProps {
    data: VesselData[]
    loading?: boolean
}

export default function UsageSummaryTable({ data, loading = false }: UsageSummaryTableProps) {
    if (loading) {
        return (
            <Card className="p-6">
                <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                    <div className="space-y-3">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="h-4 bg-gray-300 rounded"></div>
                        ))}
                    </div>
                </div>
            </Card>
        )
    }

    return (
        <Card className="p-6">
            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        Usage Over Selected Period
                    </h2>
                    <h3 className="text-base font-medium text-gray-700 dark:text-gray-300">
                        Total Usage Summary
                    </h3>
                </div>

                <div className="overflow-hidden">
                    <Table hoverable overflow>
                        <thead>
                            <tr className="bg-primary text-white">
                                <th className="px-4 py-3 text-left font-semibold">Vessel</th>
                                <th className="px-4 py-3 text-left font-semibold">KITP Number</th>
                                <th className="px-4 py-3 text-right font-semibold">Total Priority (GB)</th>
                                <th className="px-4 py-3 text-right font-semibold">Total Standard (GB)</th>
                                <th className="px-4 py-3 text-right font-semibold">Combined (GB)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((vessel, index) => (
                                <tr 
                                    key={vessel.kitpNumber}
                                    className={`
                                        border-b border-gray-200 dark:border-gray-700
                                        ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'}
                                        hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
                                    `}
                                >
                                    <td className="px-4 py-3 text-gray-900 dark:text-gray-100 font-medium">
                                        {vessel.vessel}
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 dark:text-gray-300 font-mono text-sm">
                                        {vessel.kitpNumber}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-medium">
                                        {vessel.totalPriorityGB.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-medium">
                                        {vessel.totalStandardGB.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-right text-gray-900 dark:text-gray-100 font-semibold">
                                        {vessel.combinedGB.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>

                {data.length === 0 && (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        No vessel data available
                    </div>
                )}
            </div>
        </Card>
    )
}
