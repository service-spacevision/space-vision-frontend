'use client'

import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Loading from '@/components/shared/Loading'
import { COLORS } from '@/constants/chart.constant'
import isEmpty from 'lodash/isEmpty'
import dynamic from 'next/dynamic'

type ChartLegendProps = {
    label: string
    value: number
    color?: string
    showBadge?: boolean
}

const Chart = dynamic(() => import('@/components/shared/Chart'), {
    ssr: false,
    loading: () => (
        <div className="h-[300px] flex items-center justify-center">
            <Loading loading />
        </div>
    ),
})

const ChartLegend = ({ label, value, color, showBadge = true }: ChartLegendProps) => (
    <div className="flex gap-2">
        {showBadge && (
            <Badge className="mt-2.5" style={{ backgroundColor: color }} />
        )}
        <div>
            <h5 className="font-bold">{value}</h5>
            <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
        </div>
    </div>
)

const UsageChart = () => {
    // 🔹 Multiple 7-day data objects
    const datasets = [
        {
            title: "Vessel 1",
            key: "last-7-days",
            onGoing: 540,
            finished: 430,
            total: 970,
            series: [
                { name: "Priority GB", data: [5, 12, 20, 28, 35, 44, 53] },
                { name: "Standard GB", data: [3, 8, 14, 20, 27, 42, 49] },
            ],
            range: ["01 Jan", "02 Jan", "03 Jan", "04 Jan", "05 Jan", "06 Jan", "07 Jan"],
        },
        {
            title: "Vessel 2",
            key: "last-7-days",
            onGoing: 480,
            finished: 390,
            total: 870,
            series: [
                { name: "Priority GB", data: [7, 14, 21, 25, 33, 40, 50] },
                { name: "Standard GB", data: [4, 9, 13, 18, 23, 38, 47] },
            ],
            range: ["08 Jan", "09 Jan", "10 Jan", "11 Jan", "12 Jan", "13 Jan", "14 Jan"],
        },
    ]

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {datasets.map((data, idx) => (
                <Card key={idx}>
                    <div className="flex sm:flex-row flex-col md:items-center justify-between mb-6 gap-4">
                        <h4>{data.title}</h4>
                    </div>
                    {!isEmpty(data) && (
                        <>
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <ChartLegend
                                        showBadge={false}
                                        label="Total Tasks"
                                        value={data.total}
                                    />
                                </div>
                                <div className="flex gap-x-6">
                                    <ChartLegend
                                        color={COLORS[0]}
                                        label={data.series[0].name}
                                        value={data.onGoing}
                                    />
                                    <ChartLegend
                                        color={COLORS[1]}
                                        label={data.series[1].name}
                                        value={data.finished}
                                    />
                                </div>
                            </div>
                            <Chart
                                series={data.series}
                                xAxis={data.range}
                                type="bar"
                                customOptions={{
                                    colors: [COLORS[0], COLORS[1]],
                                    legend: { show: false },
                                    plotOptions: {
                                        bar: {
                                            columnWidth: '15px',
                                            borderRadius: 4,
                                            borderRadiusApplication: 'end',
                                            isFunnel3d: true,
                                        },
                                    },
                                }}
                            />
                        </>
                    )}
                </Card>
            ))}
        </div>
    )
}

export default UsageChart
