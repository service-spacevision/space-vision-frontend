'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { 
    TbRouter, 
    TbNetwork, 
    TbKey, 
    TbServer2,
    TbCopy,
    TbShieldCheck
} from 'react-icons/tb'
import { HiOutlineGlobeAlt, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi'
import { RiWifiLine } from 'react-icons/ri'
import { useState } from 'react'
import type { RouterInfo as RouterInfoType } from '../types'

interface RouterInfoProps {
    routerInfo: RouterInfoType
}

const RouterInfo = ({ routerInfo }: RouterInfoProps) => {
    const [showCredentials, setShowCredentials] = useState(false)
    const [copied, setCopied] = useState<string | null>(null)

    const copyToClipboard = async (text: string, type: string) => {
        try {
            await navigator.clipboard.writeText(text)
            setCopied(type)
            setTimeout(() => setCopied(null), 2000)
        } catch (err) {
            console.error('Failed to copy:', err)
        }
    }

    const connectionDetails = [
        {
            icon: <HiOutlineGlobeAlt className="text-blue-400" />,
            label: 'IP Address',
            value: routerInfo.ip,
            type: 'ip',
            copyable: true
        },
        {
            icon: <TbNetwork className="text-purple-400" />,
            label: 'Port',
            value: routerInfo.port.toString(),
            type: 'port',
            copyable: true
        },
        {
            icon: <TbKey className="text-green-400" />,
            label: 'Username',
            value: routerInfo.mikrotikUserName,
            type: 'username',
            copyable: true,
            sensitive: true
        }
    ]

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-white flex items-center space-x-3">
                    <TbRouter className="text-blue-400" />
                    <span>Router Information</span>
                </h2>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span>Connected</span>
                </Badge>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Connection Details */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 h-full">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-2 bg-blue-500/20 rounded-lg">
                                <TbServer2 className="text-blue-400 text-xl" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Connection Details</h3>
                                <p className="text-blue-200 text-sm">Smartbox Router Configuration</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {connectionDetails.map((detail) => (
                                <div key={detail.type} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2 text-blue-200">
                                            {detail.icon}
                                            <span className="text-sm font-medium">{detail.label}</span>
                                        </div>
                                        
                                        {detail.sensitive && (
                                            <Button
                                                size="sm"
                                                variant="plain"
                                                onClick={() => setShowCredentials(!showCredentials)}
                                                className="text-blue-300 hover:text-blue-100 p-1"
                                                icon={showCredentials ? <HiOutlineEyeOff /> : <HiOutlineEye />}
                                            />
                                        )}
                                    </div>
                                    
                                    <div className="bg-white/5 rounded-lg p-3 border border-white/10 flex items-center justify-between">
                                        <code className="text-white font-mono text-sm">
                                            {detail.sensitive && !showCredentials 
                                                ? '••••••••' 
                                                : detail.value
                                            }
                                        </code>
                                        
                                        {detail.copyable && (
                                            <Button
                                                size="sm"
                                                variant="plain"
                                                onClick={() => copyToClipboard(detail.value, detail.type)}
                                                className={`transition-all duration-200 ${
                                                    copied === detail.type
                                                        ? 'text-green-400'
                                                        : 'text-blue-300 hover:text-blue-100'
                                                }`}
                                                icon={<TbCopy />}
                                            />
                                        )}
                                    </div>
                                    
                                    {copied === detail.type && (
                                        <motion.p
                                            initial={{ opacity: 0, y: -5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-green-400 text-xs"
                                        >
                                            Copied to clipboard!
                                        </motion.p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </Card>
                </motion.div>

                {/* Network Status */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 h-full">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-2 bg-green-500/20 rounded-lg">
                                <RiWifiLine className="text-green-400 text-xl" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Network Status</h3>
                                <p className="text-blue-200 text-sm">Current network health</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Status Indicators */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                                        <span className="text-green-300 font-medium">Router Online</span>
                                    </div>
                                    <TbShieldCheck className="text-green-400 text-lg" />
                                </div>

                                <div className="flex items-center justify-between p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                                        <span className="text-blue-300 font-medium">Connection Secure</span>
                                    </div>
                                    <TbShieldCheck className="text-blue-400 text-lg" />
                                </div>

                                <div className="flex items-center justify-between p-3 bg-purple-500/10 rounded-lg border border-purple-500/20">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                                        <span className="text-purple-300 font-medium">MikroTik Ready</span>
                                    </div>
                                    <TbShieldCheck className="text-purple-400 text-lg" />
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="pt-4 border-t border-white/10">
                                <p className="text-blue-200 text-sm mb-3">Quick Connection</p>
                                <Button
                                    onClick={() => copyToClipboard(`${routerInfo.ip}:${routerInfo.port}`, 'connection')}
                                    className="w-full bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 hover:border-blue-400"
                                    icon={<TbCopy />}
                                >
                                    Copy Connection String
                                </Button>
                                
                                {copied === 'connection' && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-green-400 text-xs mt-2 text-center"
                                    >
                                        Connection string copied!
                                    </motion.p>
                                )}
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}

export default RouterInfo
