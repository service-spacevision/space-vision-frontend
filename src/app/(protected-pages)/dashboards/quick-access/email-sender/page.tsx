'use client'

import { useState } from 'react'
import { Tabs, toast, Notification } from '@/components/ui'
import { EmailSender, EmailPreview, RecentEmails } from './_components'
import { EmailSenderService } from './_components/EmailSenderService'
import { EmailFormData } from './types'

export default function Page() {
    const [formData, setFormData] = useState<Partial<EmailFormData>>({
        emailTemplate: 'activation',
        signatory: 'admin'
    })
    const [isLoading, setIsLoading] = useState(false)
    const [activeTab, setActiveTab] = useState('sender')

    const [refreshTrigger, setRefreshTrigger] = useState(0)

    const handleFormChange = (data: Partial<EmailFormData>) => {
        setFormData(data)
    }

    const handleSendEmail = async (data: EmailFormData) => {
        setIsLoading(true)
        try {
            const result = await EmailSenderService.sendEmail(data)
            toast.push(
                <Notification type="success" title="Success">
                    {result.message}
                </Notification>,
                { placement: 'top-center' }
            )
            // Reset form data after successful send
            setFormData({
                emailTemplate: 'activation',
                signatory: 'admin'
            })
            // Trigger refresh of recent emails
            setRefreshTrigger(prev => prev + 1)
        } catch (error) {
            toast.push(
                <Notification type="danger" title="Error">
                    {error instanceof Error ? error.message : 'Failed to send email'}
                </Notification>,
                { placement: 'top-center' }
            )
        } finally {
            setIsLoading(false)
        }
    }

    // Create a wrapper component that tracks form changes for preview
    const EmailSenderWithPreview = () => {
        return (
            <EmailSender 
                onSendEmail={handleSendEmail}
                onFormChange={handleFormChange}
                isLoading={isLoading}
            />
        )
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Email Sender
                    </h1>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Send automated emails to vessels with customizable templates
                    </p>
                </div>
            </div>

            {/* Email Statistics */}
            {/* <EmailStats /> */}

            <Tabs value={activeTab} onChange={(value: string) => setActiveTab(value)}>
                <Tabs.TabList className="mb-6">
                    <Tabs.TabNav value="sender">
                        Email Form
                    </Tabs.TabNav>
                    <Tabs.TabNav value="preview">
                        Preview
                    </Tabs.TabNav>
                    <Tabs.TabNav value="recent">
                        Recent Emails
                    </Tabs.TabNav>
                </Tabs.TabList>

                <Tabs.TabContent value="sender">
                    <EmailSenderWithPreview />
                </Tabs.TabContent>

                <Tabs.TabContent value="preview">
                    <EmailPreview formData={formData} />
                </Tabs.TabContent>

                <Tabs.TabContent value="recent">
                    <RecentEmails refreshTrigger={refreshTrigger} />
                </Tabs.TabContent>
            </Tabs>
        </div>
    )
}
