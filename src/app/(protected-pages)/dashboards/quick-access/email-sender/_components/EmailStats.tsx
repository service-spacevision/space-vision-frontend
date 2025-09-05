'use client'

import { Card } from '@/components/ui'
import { TbMail, TbMailOpened, TbAlertTriangle, TbClock } from 'react-icons/tb'

interface EmailStatsProps {
  refreshTrigger?: number
}

const EmailStats = ({ }: EmailStatsProps) => {
  // Mock statistics data
  const stats = [
    {
      icon: TbMail,
      label: 'Total Sent',
      value: '1,247',
      change: '+12%',
      changeType: 'positive' as const,
      description: 'Emails sent this month'
    },
    {
      icon: TbMailOpened,
      label: 'Successfully Delivered',
      value: '1,198',
      change: '+8%',
      changeType: 'positive' as const,
      description: 'Delivery success rate: 96.1%'
    },
    {
      icon: TbAlertTriangle,
      label: 'Failed',
      value: '49',
      change: '-3%',
      changeType: 'negative' as const,
      description: 'Failed deliveries this month'
    },
    {
      icon: TbClock,
      label: 'Pending',
      value: '8',
      change: '0',
      changeType: 'neutral' as const,
      description: 'Currently in queue'
    }
  ]

  const getChangeColor = (changeType: 'positive' | 'negative' | 'neutral') => {
    switch (changeType) {
      case 'positive':
        return 'text-emerald-600'
      case 'negative':
        return 'text-red-600'
      default:
        return 'text-gray-500'
    }
  }

  const getIconColor = (changeType: 'positive' | 'negative' | 'neutral') => {
    switch (changeType) {
      case 'positive':
        return 'text-emerald-500 bg-emerald-100'
      case 'negative':
        return 'text-red-500 bg-red-100'
      default:
        return 'text-blue-500 bg-blue-100'
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <Card key={index} className="p-6">
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${getIconColor(stat.changeType)}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                {stat.change !== '0' && (
                  <span className={`text-sm font-medium ${getChangeColor(stat.changeType)}`}>
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

export default EmailStats
