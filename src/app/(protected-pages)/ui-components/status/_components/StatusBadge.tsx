'use client'

import { FaTools, FaExclamationTriangle } from 'react-icons/fa'
import { TbShipOff } from 'react-icons/tb'
import { IoBoat } from 'react-icons/io5'
import './vessel-status-animations.css'
import type { Vessel } from '../../../platform/vessel-management/vessel-overview/types'

interface StatusBadgeProps {
    status: Vessel['status']
    showIcon?: boolean
    size?: 'sm' | 'md' | 'lg'
}

export default function StatusBadge({ 
    status = 'active', 
    showIcon = true, 
    size = 'md' 
}: StatusBadgeProps) {
    const getStatusConfig = (status: Vessel['status']) => {
        switch (status) {
            case 'active':
                return {
                    icon: IoBoat,
                    label: 'Active',
                    baseClasses: 'bg-gradient-to-r from-emerald-50 to-green-50 text-emerald-700 border border-emerald-200 dark:from-emerald-900/30 dark:to-green-900/30 dark:text-emerald-300 dark:border-emerald-700/50',
                    iconClasses: 'text-emerald-600 dark:text-emerald-400',
                    animation: 'animate-ship-sail',
                    pulseColor: 'bg-emerald-500'
                }
            case 'inactive':
                return {
                    icon: TbShipOff,
                    label: 'Inactive',
                    baseClasses: 'bg-gradient-to-r from-red-50 to-rose-50 text-red-700 border border-red-200 dark:from-red-900/30 dark:to-rose-900/30 dark:text-red-300 dark:border-red-700/50',
                    iconClasses: 'text-red-600 dark:text-red-400',
                    animation: 'animate-fade',
                    pulseColor: 'bg-red-500'
                }
            case 'maintenance':
                return {
                    icon: FaTools,
                    label: 'Maintenance',
                    baseClasses: 'bg-gradient-to-r from-amber-50 to-yellow-50 text-amber-700 border border-amber-200 dark:from-amber-900/30 dark:to-yellow-900/30 dark:text-amber-300 dark:border-amber-700/50',
                    iconClasses: 'text-amber-600 dark:text-amber-400',
                    animation: 'animate-gentle-bounce',
                    pulseColor: 'bg-amber-500'
                }
            default:
                return {
                    icon: FaExclamationTriangle,
                    label: 'Unknown',
                    baseClasses: 'bg-gradient-to-r from-gray-50 to-slate-50 text-gray-700 border border-gray-200 dark:from-gray-800/30 dark:to-slate-800/30 dark:text-gray-300 dark:border-gray-600/50',
                    iconClasses: 'text-gray-600 dark:text-gray-400',
                    animation: '',
                    pulseColor: 'bg-gray-500'
                }
        }
    }

    const getSizeClasses = (size: 'sm' | 'md' | 'lg') => {
        switch (size) {
            case 'sm':
                return {
                    container: 'px-2 py-1 text-xs rounded-md',
                    icon: 'w-3 h-3',
                    pulse: 'w-2 h-2'
                }
            case 'lg':
                return {
                    container: 'px-4 py-2 text-sm rounded-lg',
                    icon: 'w-5 h-5',
                    pulse: 'w-3 h-3'
                }
            default: // md
                return {
                    container: 'px-3 py-1.5 text-sm rounded-lg',
                    icon: 'w-4 h-4',
                    pulse: 'w-2.5 h-2.5'
                }
        }
    }

    const config = getStatusConfig(status)
    const sizeClasses = getSizeClasses(size)
    const IconComponent = config.icon

    return (
        <div className="relative inline-flex items-center">
            {/* Animated pulse for active status */}
            {/* {status === 'active' && (
                <span className="absolute -top-2 -right-1 flex h-3 w-3">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${config.pulseColor} opacity-75`}></span>
                    <span className={`relative inline-flex rounded-full ${sizeClasses.pulse} ${config.pulseColor}`}></span>
                </span>
            )} */}
            
            {/* Main badge */}
            <div className={`
                vessel-status-badge inline-flex items-center gap-2 font-medium transition-all duration-200 shadow-sm hover:shadow-md
                ${config.baseClasses} 
                ${sizeClasses.container}
                ${config.animation}
            `}>
                {showIcon && (
                    <IconComponent 
                        className={`
                            ${sizeClasses.icon} 
                            ${config.iconClasses} 
                            ${status === 'active' ? 'animate-float' : ''} 
                            ${status === 'maintenance' ? 'maintenance-rotate' : ''}
                            ${status === 'inactive' ? 'animate-fade' : ''}
                            transition-transform duration-200
                        `} 
                    />
                )}
                <span className="whitespace-nowrap font-semibold">{config.label}</span>
                
                {/* Status indicator dot */}
                <div className={`
                    w-2 h-2 rounded-full 
                    ${config.pulseColor}
                    ${status === 'active' ? 'animate-ping' : ''}
                    ${status === 'maintenance' ? 'animate-ping' : ''}
                `} />
            </div>
        </div>
    )
}