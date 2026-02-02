'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Tabs } from '@/components/ui/Tabs'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { RiWifiLine, RiServerLine, RiShutDownLine } from 'react-icons/ri'
import { HiOutlineDatabase } from 'react-icons/hi'
import { TbNetwork } from 'react-icons/tb'
import type { CrewLoginResponse } from '../types'
import UsageStats from './UsageStats'
import SessionCard from './SessionCard'
import RouterInfo from './RouterInfo'


interface CrewDashboardProps {
    loginData: CrewLoginResponse
    onLogout: () => void
}

const CrewDashboard = ({ loginData, onLogout }: CrewDashboardProps) => {
    const [activeTab, setActiveTab] = useState('current')

    const { data } = loginData
    const { vesselName, currentSession, allTime, routerInfo } = data

    // Calculate total stats
    const totalCurrentSessions = currentSession.length
    const totalAllTimeUsers = allTime.length
    const currentTotalUsage = currentSession.reduce((acc, session) => acc + parseFloat(session.percentageUsed), 0)

    const tabList = [
        {
            value: 'current',
            label: (
                <div className="flex items-center space-x-1 sm:space-x-2">
                    <RiWifiLine className="text-base sm:text-lg" />
                    <span className="text-xs sm:text-sm md:text-base">Active</span>
                    <span className="hidden sm:inline">Sessions</span>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                        {totalCurrentSessions}
                    </Badge>
                </div>
            )
        },
        {
            value: 'alltime',
            label: (
                <div className="flex items-center space-x-1 sm:space-x-2">
                    <HiOutlineDatabase className="text-base sm:text-lg" />
                    <span className="text-xs sm:text-sm md:text-base">All Time</span>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                        {totalAllTimeUsers}
                    </Badge>
                </div>
            )
        },
        // {
        //     value: 'router',
        //     label: (
        //         <div className="flex items-center space-x-1 sm:space-x-2">
        //             <TbRouter className="text-base sm:text-lg" />
        //             <span className="text-xs sm:text-sm md:text-base">Router</span>
        //         </div>
        //     )
        // }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-3 sm:p-4 md:p-6">
            <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-3 sm:space-y-4 lg:space-y-0 gap-3"
                >
                    <div className="space-y-1 sm:space-y-2">
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white break-words">
                            Welcome aboard, {data.vesselName || 'Crew Member'}!
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-blue-200 text-xs sm:text-sm">
                            <div className="flex items-center space-x-1 sm:space-x-2">
                                <TbNetwork className="text-base sm:text-lg md:text-xl text-blue-400" />
                                <span className="font-medium">Vessel: {vesselName}</span>
                            </div>
                            <div className="flex items-center space-x-1 sm:space-x-2">
                                <RiServerLine className="text-base sm:text-lg md:text-xl text-purple-400" />
                                <span>Username: {routerInfo?.mikrotikUserName}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                        <div className="flex-1 sm:flex-initial">
                            <UsageStats
                                totalSessions={totalCurrentSessions}
                                totalUsage={currentTotalUsage}
                            />
                        </div>
                        <Button
                            onClick={onLogout}
                            className="bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 hover:border-red-400 px-4 sm:px-6 py-2 sm:py-3 rounded-xl transition-all duration-300 text-sm sm:text-base"
                            icon={<RiShutDownLine />}
                        >
                            Logout
                        </Button>
                    </div>
                </motion.div>

                {/* Main Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
                        <Tabs 
                            value={activeTab} 
                            onChange={setActiveTab}
                            variant="underline"
                            className="p-3 sm:p-4 md:p-6"
                        >
                            <Tabs.TabList className="border-b border-white/20 mb-4 sm:mb-6 overflow-x-auto">
                                {tabList.map((tab) => (
                                    <Tabs.TabNav
                                        key={tab.value}
                                        value={tab.value}
                                        className={`px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                                            activeTab === tab.value
                                                ? 'text-blue-300 border-blue-400'
                                                : 'text-blue-200/70 hover:text-blue-200'
                                        }`}
                                    >
                                        {tab.label}
                                    </Tabs.TabNav>
                                ))}
                            </Tabs.TabList>

                            <Tabs.TabContent value="current">
                                <motion.div
                                    key="current"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-4 sm:space-y-6"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
                                        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white flex items-center space-x-2 sm:space-x-3">
                                            <RiWifiLine className="text-green-400 text-xl sm:text-2xl" />
                                            <span>Active Sessions</span>
                                        </h2>
                                        <div className="flex items-center space-x-2 text-green-400 text-xs sm:text-sm">
                                            <div className="w-2 sm:w-3 h-2 sm:h-3 bg-green-400 rounded-full animate-pulse" />
                                            <span className="font-medium">Live Updates</span>
                                        </div>
                                    </div>

                                    <div className="grid gap-3 sm:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                                        {currentSession.map((session, index) => (
                                            <motion.div
                                                key={session.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                            >
                                                <SessionCard session={session} type="current" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </Tabs.TabContent>

                            <Tabs.TabContent value="alltime">
                                <motion.div
                                    key="alltime"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-4 sm:space-y-6"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-3 sm:mb-4">
                                        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white flex items-center space-x-2 sm:space-x-3">
                                            <HiOutlineDatabase className="text-blue-400 text-xl sm:text-2xl" />
                                            <span>All Time Usage</span>
                                        </h2>
                                        <div className="text-blue-200 text-xs sm:text-sm">
                                            Total Users: {totalAllTimeUsers}
                                        </div>
                                    </div>

                                    <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {allTime.map((usage, index) => (
                                            <motion.div
                                                key={usage.id}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                            >
                                                <SessionCard session={usage} type="alltime" />
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            </Tabs.TabContent>

                            <Tabs.TabContent value="router">
                                <motion.div
                                    key="router"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <RouterInfo routerInfo={routerInfo} />
                                </motion.div>
                            </Tabs.TabContent>
                        </Tabs>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}

export default CrewDashboard
