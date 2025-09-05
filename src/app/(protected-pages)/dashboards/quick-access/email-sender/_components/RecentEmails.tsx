'use client'

import { useState, useEffect } from 'react'
import { Card, Table, Badge, Button } from '@/components/ui'

interface RecentEmail {
  id: string
  recipientEmail: string
  emailTemplate: string
  vesselName: string
  status: 'sent' | 'failed' | 'pending'
  sentAt: Date
}

interface RecentEmailsProps {
  refreshTrigger?: number
}

const RecentEmails = ({ refreshTrigger = 0 }: RecentEmailsProps) => {
  const [recentEmails, setRecentEmails] = useState<RecentEmail[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Mock data for recent emails
  const fetchRecentEmails = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockEmails: RecentEmail[] = [
      {
        id: '1',
        recipientEmail: 'captain@vessel1.com',
        emailTemplate: 'activation',
        vesselName: 'Ocean Explorer',
        status: 'sent',
        sentAt: new Date(Date.now() - 5 * 60 * 1000) // 5 minutes ago
      },
      {
        id: '2',
        recipientEmail: 'admin@vessel2.com',
        emailTemplate: 'password-change',
        vesselName: 'Sea Navigator',
        status: 'sent',
        sentAt: new Date(Date.now() - 15 * 60 * 1000) // 15 minutes ago
      },
      {
        id: '3',
        recipientEmail: 'crew@vessel3.com',
        emailTemplate: 'ip-request',
        vesselName: 'Wave Rider',
        status: 'failed',
        sentAt: new Date(Date.now() - 30 * 60 * 1000) // 30 minutes ago
      },
      {
        id: '4',
        recipientEmail: 'captain@vessel4.com',
        emailTemplate: 'otp-in',
        vesselName: 'Deep Blue',
        status: 'sent',
        sentAt: new Date(Date.now() - 60 * 60 * 1000) // 1 hour ago
      },
    ]
    
    setRecentEmails(mockEmails)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchRecentEmails()
  }, [refreshTrigger])

  const getStatusBadge = (status: RecentEmail['status']) => {
    const statusConfig = {
      sent: { color: 'emerald' as const, text: 'Sent' },
      failed: { color: 'red' as const, text: 'Failed' },
      pending: { color: 'amber' as const, text: 'Pending' }
    }
    
    const config = statusConfig[status]
    return <Badge className={`bg-${config.color}-100 text-${config.color}-800`}>{config.text}</Badge>
  }

  const getTemplateLabel = (template: string) => {
    const labels = {
      'activation': 'Activation',
      'password-change': 'Password Change',
      'ip-request': 'IP Request',
      'otp-in': 'OTP'
    }
    return labels[template as keyof typeof labels] || template
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    if (minutes > 0) return `${minutes}m ago`
    return 'Just now'
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent Emails</h3>
        <Button 
          size="sm" 
          variant="default" 
          onClick={fetchRecentEmails}
          loading={isLoading}
        >
          Refresh
        </Button>
      </div>

      {recentEmails.length === 0 && !isLoading ? (
        <div className="text-center text-gray-500 py-8">
          <p>No recent emails found</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <Table.THead>
              <Table.Tr>
                <Table.Th>Recipient</Table.Th>
                <Table.Th>Vessel</Table.Th>
                <Table.Th>Template</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Sent</Table.Th>
              </Table.Tr>
            </Table.THead>
            <Table.TBody>
              {isLoading ? (
                <Table.Tr>
                  <Table.Td colSpan={5} className="text-center py-8">
                    Loading recent emails...
                  </Table.Td>
                </Table.Tr>
              ) : (
                recentEmails.map((email) => (
                  <Table.Tr key={email.id}>
                    <Table.Td>
                      <div className="font-medium">{email.recipientEmail}</div>
                    </Table.Td>
                    <Table.Td>
                      <div>{email.vesselName}</div>
                    </Table.Td>
                    <Table.Td>
                      <div>{getTemplateLabel(email.emailTemplate)}</div>
                    </Table.Td>
                    <Table.Td>
                      {getStatusBadge(email.status)}
                    </Table.Td>
                    <Table.Td>
                      <div className="text-sm text-gray-500">
                        {formatTime(email.sentAt)}
                      </div>
                    </Table.Td>
                  </Table.Tr>
                ))
              )}
            </Table.TBody>
          </Table>
        </div>
      )}
    </Card>
  )
}

export default RecentEmails
