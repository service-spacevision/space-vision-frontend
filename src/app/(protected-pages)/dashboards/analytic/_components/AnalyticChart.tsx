'use client'

import { useEffect, useRef } from 'react'
import Card from '@/components/ui/Card'
import Loading from '@/components/shared/Loading'
import { COLORS } from '@/constants/chart.constant'
import useTheme from '@/utils/hooks/useTheme'
import { NumericFormat } from 'react-number-format'
import dynamic from 'next/dynamic'
import type { VesselAnalyticData } from '../types'

type VesselAnalyticProps = {
    data: VesselAnalyticData
}

const Chart = dynamic(() => import('@/components/shared/Chart'), {
    ssr: false,
    loading: () => (
        <div className="h-[330px] flex items-center justify-center">
            <Loading loading />
        </div>
    ),
})

const VesselAnalytic = ({ data }: VesselAnalyticProps) => {
    const isFirstRender = useRef(true)

    const sideNavCollapse = useTheme((state) => state.layout.sideNavCollapse)

    useEffect(() => {
        if (!sideNavCollapse && isFirstRender.current) {
            isFirstRender.current = false
            return
        }

        if (!isFirstRender.current) {
            window.dispatchEvent(new Event('resize'))
        }
    }, [sideNavCollapse])

    return (
        <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="font-bold text-lg">Vessel Data Usage Analytics</h4>
                <div className="inline-flex items-center gap-4 bg-gray-50 dark:bg-gray-800/50 px-4 py-2 rounded-lg">
                    <div className="flex items-center gap-2">
                        <div
                            className="h-3 w-3 rounded-full shadow-sm"
                            style={{ backgroundColor: COLORS[0] }}
                        />
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Priority</div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div
                            className="h-3 w-3 rounded-full shadow-sm"
                            style={{ backgroundColor: COLORS[7] }}
                        />
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Standard</div>
                    </div>
                </div>
            </div>
            <div className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-5 rounded-xl border border-blue-100 dark:border-blue-800/50">
                        <div className="mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                            Total Priority Usage (GB)
                        </div>
                        <div className="flex items-end gap-2">
                            <h2 className="font-bold text-3xl text-blue-700 dark:text-blue-400">
                                <NumericFormat
                                    displayType="text"
                                    value={data.totalPriorityUsages.value}
                                    thousandSeparator={true}
                                    decimalScale={2}
                                    fixedDecimalScale
                                />
                            </h2>
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-5 rounded-xl border border-purple-100 dark:border-purple-800/50">
                        <div className="mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                            Total Standard Usage (GB)
                        </div>
                        <div className="flex items-end gap-2">
                            <h2 className="font-bold text-3xl text-purple-700 dark:text-purple-400">
                                <NumericFormat
                                    displayType="text"
                                    value={data.totalStandardUsages.value}
                                    thousandSeparator={true}
                                    decimalScale={2}
                                    fixedDecimalScale
                                />
                            </h2>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-6 min-h-[330px]">
                <Chart
                    type="line"
                    series={data.series}
                    xAxis={data.date}
                    height="330px"
                    customOptions={{
                        legend: { show: false },
                        colors: [COLORS[0], COLORS[7]],
                    }}
                />
            </div>
        </Card>
    )
}

export default VesselAnalytic
