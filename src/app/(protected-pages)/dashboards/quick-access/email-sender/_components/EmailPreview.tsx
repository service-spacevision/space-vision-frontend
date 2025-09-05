'use client'

import { Card } from '@/components/ui'
import { EmailFormData } from '../types'

interface EmailPreviewProps {
  formData: Partial<EmailFormData>
}

const EmailPreview = ({ formData }: EmailPreviewProps) => {
  const getEmailContent = () => {
    const { emailTemplate, vesselName, kitNumber, subCustomer, ssid, wifiPassword } = formData

    switch (emailTemplate) {
      case 'activation':
        return {
          subject: `Vessel Activation - ${vesselName || '[Vessel Name]'}`,
          body: `
            <h2>Vessel Activation Notice</h2>
            <p>Dear Customer,</p>
            <p>Your vessel <strong>${vesselName || '[Vessel Name]'}</strong> has been successfully activated.</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <h3>Activation Details:</h3>
              <ul>
                <li><strong>Vessel Name:</strong> ${vesselName || '[Vessel Name]'}</li>
                <li><strong>KIT Number:</strong> ${kitNumber || '[KIT Number]'}</li>
                <li><strong>Sub Customer:</strong> ${subCustomer || '[Sub Customer]'}</li>
              </ul>
            </div>
            <p>Your vessel is now ready for operation.</p>
            <p>Best regards,<br/>Space Vision Team</p>
          `
        }
      
      case 'password-change':
        return {
          subject: `Password Change Notification - ${vesselName || '[Vessel Name]'}`,
          body: `
            <h2>Password Change Notification</h2>
            <p>Dear Customer,</p>
            <p>The password for your vessel <strong>${vesselName || '[Vessel Name]'}</strong> has been updated.</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <h3>Connection Details:</h3>
              <ul>
                <li><strong>Vessel Name:</strong> ${vesselName || '[Vessel Name]'}</li>
                <li><strong>KIT Number:</strong> ${kitNumber || '[KIT Number]'}</li>
                <li><strong>Sub Customer:</strong> ${subCustomer || '[Sub Customer]'}</li>
                <li><strong>SSID:</strong> ${ssid || '[SSID]'}</li>
                <li><strong>New Wi-Fi Password:</strong> ${wifiPassword || '[Wi-Fi Password]'}</li>
              </ul>
            </div>
            <p><strong>Important:</strong> Please update your devices with the new password.</p>
            <p>Best regards,<br/>Space Vision Team</p>
          `
        }
      
      case 'ip-request':
        return {
          subject: `IP Configuration Request - ${vesselName || '[Vessel Name]'}`,
          body: `
            <h2>IP Configuration Request</h2>
            <p>Dear Customer,</p>
            <p>An IP configuration request has been submitted for your vessel <strong>${vesselName || '[Vessel Name]'}</strong>.</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <h3>Request Details:</h3>
              <ul>
                <li><strong>Vessel Name:</strong> ${vesselName || '[Vessel Name]'}</li>
                <li><strong>KIT Number:</strong> ${kitNumber || '[KIT Number]'}</li>
                <li><strong>Sub Customer:</strong> ${subCustomer || '[Sub Customer]'}</li>
              </ul>
            </div>
            <p>Your request is being processed and you will be notified once the IP configuration is complete.</p>
            <p>Best regards,<br/>Space Vision Team</p>
          `
        }
      
      case 'otp-in':
        return {
          subject: `One-Time Password - ${vesselName || '[Vessel Name]'}`,
          body: `
            <h2>One-Time Password (OTP)</h2>
            <p>Dear Customer,</p>
            <p>A one-time password has been generated for your vessel <strong>${vesselName || '[Vessel Name]'}</strong>.</p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
              <h3>OTP Details:</h3>
              <ul>
                <li><strong>Vessel Name:</strong> ${vesselName || '[Vessel Name]'}</li>
                <li><strong>KIT Number:</strong> ${kitNumber || '[KIT Number]'}</li>
                <li><strong>Sub Customer:</strong> ${subCustomer || '[Sub Customer]'}</li>
                <li><strong>OTP:</strong> <span style="font-family: monospace; background: #e3f2fd; padding: 3px 6px; border-radius: 3px;">[Generated OTP]</span></li>
              </ul>
            </div>
            <p><strong>Note:</strong> This OTP is valid for a limited time only.</p>
            <p>Best regards,<br/>Space Vision Team</p>
          `
        }
      
      default:
        return {
          subject: 'Select a template to see preview',
          body: '<p>Please select an email template to see the preview.</p>'
        }
    }
  }

  const emailContent = getEmailContent()

  if (!formData.emailTemplate) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Email Preview</h3>
        <div className="text-center text-gray-500 py-8">
          <p>Select an email template to see the preview</p>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Email Preview</h3>
      
      <div className="space-y-4">
        {/* Email Header */}
        <div className="border-b pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">To:</span>
              <span className="ml-2">{formData.recipientEmail || '[Recipient Email]'}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">From:</span>
              <span className="ml-2">noreply@spacevision.com</span>
            </div>
          </div>
          <div className="mt-2">
            <span className="font-medium text-gray-600">Subject:</span>
            <span className="ml-2">{emailContent.subject}</span>
          </div>
        </div>

        {/* Email Body */}
        <div className="bg-white border rounded-lg p-6 shadow-sm">
          <div 
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: emailContent.body }}
          />
        </div>

        {/* Footer */}
        <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded">
          <p>This is a preview of the email that will be sent. The actual email may contain additional formatting and branding elements.</p>
        </div>
      </div>
    </Card>
  )
}

export default EmailPreview
