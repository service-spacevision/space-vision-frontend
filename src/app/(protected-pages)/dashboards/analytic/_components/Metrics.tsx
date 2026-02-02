'use client'

import Card from '@/components/ui/Card'
import classNames from '@/utils/classNames'
import { NumericFormat } from 'react-number-format'
import { TbUsers, TbUsersGroup, TbShip } from 'react-icons/tb'
import { MetricsData } from '../types'
import type { ReactNode } from 'react'

type WidgetProps = {
    title: string
    value: string | number | ReactNode
    totalValue: number
    icon: ReactNode
    iconClass: string
}

type MetricsProps = {
    data: MetricsData
}

const Widget = ({
    title,
    value,
    totalValue,
    icon,
    iconClass,
}: WidgetProps) => {
    return (
        <Card className="flex-1 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-500 group">
            <div className="flex justify-between gap-2 relative">
                <div className="flex-1">
                    <div className="mb-8 text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                        {title}
                    </div>
                    <h2 className="mb-2 font-bold text-3xl bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                        {value}
                    </h2>
                    <div className="inline-flex items-center flex-wrap gap-1">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            Total: <span className="text-gray-700 dark:text-gray-300 font-semibold">
                                <NumericFormat
                                    displayType="text"
                                    value={totalValue}
                                    thousandSeparator={true}
                                />
                            </span>
                        </span>
                    </div>
                </div>
                <div
                    className={classNames(
                        'flex items-center justify-center min-h-14 min-w-14 max-h-14 max-w-14 text-gray-900 rounded-2xl text-2xl shadow-md group-hover:scale-110 transition-transform duration-300',
                        iconClass,
                    )}
                >
                    {icon}
                </div>
            </div>
        </Card>
    )
}

const Metrics = ({ data }: MetricsProps) => {
    return (
        <div className="flex flex-col 2xl:flex-col xl:flex-row gap-4">
            <Widget
                title="Active Users"
                value={
                    <NumericFormat
                        displayType="text"
                        value={data.users.active}
                        thousandSeparator={true}
                    />
                }
                totalValue={data.users.total}
                icon={<TbUsers />}
                iconClass="bg-gradient-to-br from-orange-200 to-orange-300 dark:from-orange-400/30 dark:to-orange-500/30"
            />
            <Widget
                title="Active Groups"
                value={
                    <NumericFormat
                        displayType="text"
                        value={data.groups.active}
                        thousandSeparator={true}
                    />
                }
                totalValue={data.groups.total}
                icon={<TbUsersGroup />}
                iconClass="bg-gradient-to-br from-emerald-200 to-emerald-300 dark:from-emerald-400/30 dark:to-emerald-500/30"
            />
            <Widget
                title="Active Vessels"
                value={
                    <NumericFormat
                        displayType="text"
                        value={data.vessels.active}
                        thousandSeparator={true}
                    />
                }
                totalValue={data.vessels.total}
                icon={<TbShip />}
                iconClass="bg-gradient-to-br from-purple-200 to-purple-300 dark:from-purple-400/30 dark:to-purple-500/30"
            />
        </div>
    )
}

export default Metrics
