'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { RiWifiLine } from 'react-icons/ri'
import { HiOutlineChartBar } from 'react-icons/hi'

interface UsageStatsProps {
    totalSessions: number
    totalUsage: number
}

const UsageStats = ({ totalSessions, totalUsage }: UsageStatsProps) => {
    const getUsageColor = (usage: number) => {
        if (usage < 30) return 'text-green-400'
        if (usage < 70) return 'text-yellow-400'
        return 'text-red-400'
    }

    const getUsageBg = (usage: number) => {
        if (usage < 30) return 'bg-green-500/20 border-green-500/30'
        if (usage < 70) return 'bg-yellow-500/20 border-yellow-500/30'
        return 'bg-red-500/20 border-red-500/30'
    }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full"
        >
            <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-3 sm:p-4">
                <div className="flex items-center justify-between sm:justify-start sm:space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="p-1.5 sm:p-2 bg-blue-500/20 rounded-lg">
                            <RiWifiLine className="text-blue-400 text-base sm:text-lg" />
                        </div>
                        <div>
                            <p className="text-white font-semibold text-sm sm:text-base">{totalSessions}</p>
                            <p className="text-blue-200 text-[10px] sm:text-xs">Active Sessions</p>
                        </div>
                    </div>
                    
                    <div className="h-8 w-px bg-white/20" />
                    
                    <div className="flex items-center space-x-2">
                        <div className={`p-1.5 sm:p-2 rounded-lg ${getUsageBg(totalUsage)}`}>
                            <HiOutlineChartBar className={`text-base sm:text-lg ${getUsageColor(totalUsage)}`} />
                        </div>
                        <div>
                            <p className={`font-semibold text-sm sm:text-base ${getUsageColor(totalUsage)}`}>
                                {totalUsage.toFixed(1)}%
                            </p>
                            <p className="text-blue-200 text-[10px] sm:text-xs">Total Usage</p>
                        </div>
                    </div>
                </div>
            </Card>
        </motion.div>
    )
}

export default UsageStats
