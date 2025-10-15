'use client'

import Avatar from '@/components/ui/Avatar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Table from '@/components/ui/Table'
import { NumericFormat } from 'react-number-format'
import { TbBuildingStore } from 'react-icons/tb'
import dynamic from 'next/dynamic'
import type { TopOrganizationData } from '../types'

const CSVLink = dynamic(() => import('react-csv').then((mod) => mod.CSVLink), {
    ssr: false,
})

type TopOrganizationsProps = {
    data: TopOrganizationData
}

const { TBody, THead, Tr, Th, Td } = Table

const TopOrganizations = ({ data }: TopOrganizationsProps) => {
    // Calculate percentage for each organization
    const organizationsWithPercentage = data.organizations.map((org) => ({
        ...org,
        percentage: data.totalUsages > 0 
            ? ((org.total / data.totalUsages) * 100).toFixed(2)
            : '0',
    }))

    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
                <h4 className="font-bold text-lg">Top Organizations</h4>
                <CSVLink
                    filename="top-organizations.csv"
                    data={organizationsWithPercentage.map((org) => ({
                        Organization: org.name,
                        Percentage: `${org.percentage}%`,
                        'Total Usage (GB)': org.total,
                    }))}
                >
                    <Button size="sm" className="shadow-sm hover:shadow transition-shadow">
                        Export data
                    </Button>
                </CSVLink>
            </div>
            <div className="mt-5">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-5 rounded-xl border border-amber-100 dark:border-amber-800/50">
                    <div className="mb-2 text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                        Total Data Usage (GB)
                    </div>
                    <div className="flex items-end gap-2 mb-1">
                        <h2 className="font-bold text-3xl text-amber-700 dark:text-amber-400">
                            <NumericFormat
                                displayType="text"
                                value={data.totalUsages}
                                thousandSeparator={true}
                                decimalScale={2}
                                fixedDecimalScale
                            />
                        </h2>
                    </div>
                </div>
                <Table className="mt-6" hoverable={false}>
                    <THead>
                        <Tr className="bg-gray-50 dark:bg-gray-800/50">
                            <Th className="px-0! font-semibold">Organization</Th>
                            <Th className="font-semibold">Percentage</Th>
                            <Th className="px-0! font-semibold">Total (GB)</Th>
                        </Tr>
                    </THead>
                    <TBody>
                        {organizationsWithPercentage.map((org) => {
                            // Check if image is valid (not default.png or empty)
                            const hasValidImage = org.img && 
                                org.img !== '/img/others/default.png' && 
                                !org.img.includes('default.png')
                            
                            return (
                                <Tr key={org.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors">
                                    <Td className="px-0!">
                                        <div className="flex items-center gap-3">
                                            {hasValidImage ? (
                                                <Avatar
                                                    size={32}
                                                    src={org.img}
                                                    shape="circle"
                                                    className="shadow-sm"
                                                />
                                            ) : (
                                                <Avatar
                                                    size={32}
                                                    shape="circle"
                                                    className="bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-500/20 dark:to-primary-600/20 shadow-sm"
                                                    icon={
                                                        <TbBuildingStore className="text-primary-600 dark:text-primary-400" />
                                                    }
                                                />
                                            )}
                                            <div className="heading-text font-semibold">
                                                {org.name}
                                            </div>
                                        </div>
                                    </Td>
                                    <Td>
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                            {org.percentage}%
                                        </span>
                                    </Td>
                                    <Td className="px-0! font-semibold text-gray-700 dark:text-gray-300">
                                        <NumericFormat
                                            displayType="text"
                                            value={org.total}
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

export default TopOrganizations
