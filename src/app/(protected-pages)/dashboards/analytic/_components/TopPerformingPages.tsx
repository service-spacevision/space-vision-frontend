'use client'

import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Table from '@/components/ui/Table'
import { NumericFormat } from 'react-number-format'
import dynamic from 'next/dynamic'
import type { TopVesselData } from '../types'

type TopVesselsProps = {
    data: TopVesselData[]
}

const { Tr, Td, TBody, THead, Th } = Table

const CSVLink = dynamic(() => import('react-csv').then((mod) => mod.CSVLink), {
    ssr: false,
})

const TopVessels = ({ data }: TopVesselsProps) => {
    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="font-bold text-lg">Top Vessels</h4>
                <CSVLink
                    filename="top-vessels.csv"
                    data={data.map((vessel) => ({
                        'Vessel Name': vessel.name,
                        'Priority Usage (GB)': vessel.totalpriorityDataUsages.usages,
                        'Standard Usage (GB)': vessel.totalStandardDataUsages.usages,
                        'Total Usage (GB)': (
                            vessel.totalpriorityDataUsages.usages +
                            vessel.totalStandardDataUsages.usages
                        ).toFixed(2),
                    }))}
                >
                    <Button size="sm" className="shadow-sm hover:shadow transition-shadow">
                        Export data
                    </Button>
                </CSVLink>
            </div>
            <div className="mt-6">
                <Table hoverable={false}>
                    <THead>
                        <Tr className="bg-gray-50 dark:bg-gray-800/50">
                            <Th className="px-0! font-semibold">Vessel Name</Th>
                            <Th className="text-right! max-w-[120px] font-semibold">Priority (GB)</Th>
                            <Th className="text-right! max-w-[120px] font-semibold">Standard (GB)</Th>
                            <Th className="px-0! text-right! max-w-[120px] font-semibold">Total (GB)</Th>
                        </Tr>
                    </THead>
                    <TBody>
                        {data.map((vessel, index) => {
                            const totalUsage = 
                                vessel.totalpriorityDataUsages.usages +
                                vessel.totalStandardDataUsages.usages
                            
                            return (
                                <Tr key={vessel.name} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                                    <Td className="px-0!">
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-400 font-bold text-sm">
                                                #{index + 1}
                                            </div>
                                            <div className="heading-text font-semibold">
                                                {vessel.name}
                                            </div>
                                        </div>
                                    </Td>
                                    <Td className="text-right! text-gray-700 dark:text-gray-300">
                                        <NumericFormat
                                            displayType="text"
                                            value={vessel.totalpriorityDataUsages.usages}
                                            thousandSeparator={true}
                                            decimalScale={2}
                                            fixedDecimalScale
                                        />
                                    </Td>
                                    <Td className="text-right! text-gray-700 dark:text-gray-300">
                                        <NumericFormat
                                            displayType="text"
                                            value={vessel.totalStandardDataUsages.usages}
                                            thousandSeparator={true}
                                            decimalScale={2}
                                            fixedDecimalScale
                                        />
                                    </Td>
                                    <Td className="px-0! text-right! font-semibold text-gray-900 dark:text-gray-100">
                                        <NumericFormat
                                            displayType="text"
                                            value={totalUsage}
                                            thousandSeparator={true}
                                            decimalScale={2}
                                            fixedDecimalScale
                                        />
                                    </Td>
                                </Tr>
                            )
                        })}
                    </TBody>
                </Table>
            </div>
        </Card>
    )
}

export default TopVessels
