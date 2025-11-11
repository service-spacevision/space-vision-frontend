'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { 
    RiUser3Line, 
    RiTimeLine, 
    RiDownloadLine, 
    RiUploadLine, 
    RiHardDrive2Line,
    RiCalendarLine,
    RiSignalWifiLine
} from 'react-icons/ri'
import { HiOutlineClock, HiOutlineGlobeAlt } from 'react-icons/hi'
import type { CrewSession, CrewAllTimeUsage } from '../types'

interface SessionCardProps {
    session: CrewSession | CrewAllTimeUsage
    type: 'current' | 'alltime'
}

const SessionCard = ({ session, type }: SessionCardProps) => {
    const usagePercentage = parseFloat(session.percentageUsed)
    const totalUsedMB = session.rxMb + session.txMb
    
    // Get status color based on usage
    const getUsageColor = (percentage: number) => {
        if (percentage < 30) return 'text-green-400'
        if (percentage < 70) return 'text-yellow-400'
        return 'text-red-400'
    }

    const getUsageBgColor = (percentage: number) => {
        if (percentage < 30) return 'bg-green-500/20 border-green-500/30'
        if (percentage < 70) return 'bg-yellow-500/20 border-yellow-500/30'
        return 'bg-red-500/20 border-red-500/30'
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const isCurrentSession = (session: CrewSession | CrewAllTimeUsage): session is CrewSession => {
        return 'ip' in session && 'mac' in session
    }

    return (
        <motion.div
            whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)"
            }}
            transition={{ duration: 0.2 }}
        >
            <Card className={`bg-white/10 backdrop-blur-xl border border-white/20 p-4 h-full hover:bg-white/15 transition-all duration-300 ${
                type === 'current' ? 'shadow-lg shadow-green-500/10' : 'shadow-lg shadow-blue-500/10'
            }`}>
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        <div className={`p-2 rounded-lg ${
                            type === 'current' ? 'bg-green-500/20' : 'bg-blue-500/20'
                        }`}>
                            <RiUser3Line className={`text-lg ${
                                type === 'current' ? 'text-green-400' : 'text-blue-400'
                            }`} />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg">{session.username}</h3>
                            {type === 'current' && (
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                                    Online
                                </Badge>
                            )}
                        </div>
                    </div>
                    
                    <Badge className={`${getUsageBgColor(usagePercentage)} ${getUsageColor(usagePercentage)} border font-semibold`}>
                        {session.percentageUsed}%
                    </Badge>
                </div>

                {/* Connection Info for Current Sessions */}
                {isCurrentSession(session) && type === 'current' && (
                    <div className="space-y-2 mb-4 p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-blue-200 flex items-center space-x-1">
                                <HiOutlineGlobeAlt className="text-xs" />
                                <span>IP</span>
                            </span>
                            <span className="text-white font-mono">{session.ip}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-blue-200 flex items-center space-x-1">
                                <RiSignalWifiLine className="text-xs" />
                                <span>MAC</span>
                            </span>
                            <span className="text-white font-mono text-xs">{session.mac}</span>
                        </div>
                    </div>
                )}

                {/* Usage Stats */}
                <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-blue-200 flex items-center space-x-1">
                            <RiHardDrive2Line className="text-sm" />
                            <span>Usage</span>
                        </span>
                        <span className="text-white font-medium">
                            {totalUsedMB.toLocaleString()} / {session.totalAllowedMb.toLocaleString()} MB
                        </span>
                    </div>
                    
                    <Progress 
                        percent={usagePercentage} 
                        className={`h-2 ${usagePercentage < 30 ? 'text-green-400' : usagePercentage < 70 ? 'text-yellow-400' : 'text-red-400'}`}
                        customColorClass={usagePercentage < 30 ? 'bg-green-400' : usagePercentage < 70 ? 'bg-yellow-400' : 'bg-red-400'}
                    />
                </div>

                {/* Transfer Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                            <RiDownloadLine className="text-blue-400 text-sm" />
                            <span className="text-blue-200 text-xs">Download</span>
                        </div>
                        <p className="text-white font-semibold text-sm">{session.rxMb.toLocaleString()} MB</p>
                    </div>
                    
                    <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                        <div className="flex items-center space-x-2 mb-1">
                            <RiUploadLine className="text-purple-400 text-sm" />
                            <span className="text-blue-200 text-xs">Upload</span>
                        </div>
                        <p className="text-white font-semibold text-sm">{session.txMb.toLocaleString()} MB</p>
                    </div>
                </div>

                {/* Time Info */}
                <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-blue-200 flex items-center space-x-1">
                            <HiOutlineClock className="text-sm" />
                            <span>Uptime</span>
                        </span>
                        <span className="text-white font-medium">{session.uptime}</span>
                    </div>
                    
                    {!isCurrentSession(session) && (
                        <div className="flex items-center justify-between pt-1 border-t border-white/10">
                            <span className="text-blue-200 flex items-center space-x-1">
                                <RiCalendarLine className="text-sm" />
                                <span>Created</span>
                            </span>
                            <span className="text-white/80">{formatDate(session.createdAt)}</span>
                        </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                        <span className="text-blue-200 flex items-center space-x-1">
                            <RiTimeLine className="text-sm" />
                            <span>Last Updated</span>
                        </span>
                        <span className="text-white/80">{formatDate(session.lastUpdated)}</span>
                    </div>
                </div>
            </Card>
        </motion.div>
    )
}

export default SessionCard
