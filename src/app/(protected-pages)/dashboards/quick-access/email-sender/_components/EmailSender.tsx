'use client'

import { useState } from 'react'
import { 
  Card, 
  Form, 
  FormItem, 
  Input, 
  Select, 
  Button, 
  Alert 
} from '@/components/ui'
import { EmailFormData, EmailSenderProps } from '../types'
import { EMAIL_TEMPLATE_OPTIONS, SIGNATORY_OPTIONS, validateForm } from '../utils'

type SelectOption = {
  value: string
  label: string
  description?: string
}

const EmailSender = ({ onSendEmail, onFormChange, isLoading = false }: EmailSenderProps) => {
  const [formData, setFormData] = useState<Partial<EmailFormData>>({
    emailTemplate: 'activation',
    signatory: 'admin'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (field: keyof EmailFormData, value: string) => {
    const newFormData = { ...formData, [field]: value }
    setFormData(newFormData)
    
    // Notify parent component of form changes
    onFormChange?.(newFormData)
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async () => {
    const validation = validateForm(formData)
    
    if (!validation.isValid) {
      setErrors(validation.errors)
      return
    }

    setIsSubmitting(true)
    try {
      await onSendEmail(formData as EmailFormData)
      // Reset form on success
      setFormData({
        emailTemplate: 'activation',
        signatory: 'admin'
      })
      setErrors({})
    } catch (error) {
      console.error('Failed to send email:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const shouldShowPasswordFields = formData.emailTemplate === 'password-change'

  const emailTemplateOptions: SelectOption[] = EMAIL_TEMPLATE_OPTIONS.map(option => ({
    value: option.value,
    label: option.label,
    description: option.description
  }))

  const signatoryOptions: SelectOption[] = SIGNATORY_OPTIONS.map(option => ({
    value: option.value,
    label: option.label,
    description: option.description
  }))

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Email Sender
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Send automated emails to vessels with various templates
          </p>
        </div>

        <Form>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <FormItem
                label="Email Template"
                invalid={!!errors.emailTemplate}
                errorMessage={errors.emailTemplate}
              >
                <Select
                  instanceId="email-template"
                  value={emailTemplateOptions.find(opt => opt.value === formData.emailTemplate) || null}
                  placeholder="Select email template"
                  onChange={(option: SelectOption | null) => handleInputChange('emailTemplate', option?.value || '')}
                  options={emailTemplateOptions}
                  formatOptionLabel={(option: SelectOption) => (
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs text-gray-500">{option.description}</div>
                    </div>
                  )}
                  className="w-full"
                />
              </FormItem>

              <FormItem
                label="Recipient Email"
                invalid={!!errors.recipientEmail}
                errorMessage={errors.recipientEmail}
              >
                <Input
                  type="email"
                  placeholder="Enter recipient email address"
                  value={formData.recipientEmail || ''}
                  onChange={(e) => handleInputChange('recipientEmail', e.target.value)}
                />
              </FormItem>

              <FormItem
                label="Vessel Name"
                invalid={!!errors.vesselName}
                errorMessage={errors.vesselName}
              >
                <Input
                  placeholder="Enter vessel name"
                  value={formData.vesselName || ''}
                  onChange={(e) => handleInputChange('vesselName', e.target.value)}
                />
              </FormItem>

              <FormItem
                label="KIT Number"
                invalid={!!errors.kitNumber}
                errorMessage={errors.kitNumber}
              >
                <Input
                  placeholder="Enter KIT number"
                  value={formData.kitNumber || ''}
                  onChange={(e) => handleInputChange('kitNumber', e.target.value)}
                />
              </FormItem>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <FormItem
                label="Sub Customer"
                invalid={!!errors.subCustomer}
                errorMessage={errors.subCustomer}
              >
                <Input
                  placeholder="Enter sub customer"
                  value={formData.subCustomer || ''}
                  onChange={(e) => handleInputChange('subCustomer', e.target.value)}
                />
              </FormItem>

              {shouldShowPasswordFields && (
                <>
                  <FormItem
                    label="SSID (for Password Change)"
                    invalid={!!errors.ssid}
                    errorMessage={errors.ssid}
                  >
                    <Input
                      placeholder="Enter SSID"
                      value={formData.ssid || ''}
                      onChange={(e) => handleInputChange('ssid', e.target.value)}
                    />
                  </FormItem>

                  <FormItem
                    label="Wi-Fi Password (for Password Change)"
                    invalid={!!errors.wifiPassword}
                    errorMessage={errors.wifiPassword}
                  >
                    <Input
                      type="password"
                      placeholder="Enter Wi-Fi password"
                      value={formData.wifiPassword || ''}
                      onChange={(e) => handleInputChange('wifiPassword', e.target.value)}
                    />
                  </FormItem>
                </>
              )}

              <FormItem
                label="Signatory"
                invalid={!!errors.signatory}
                errorMessage={errors.signatory}
              >
                <Select
                  instanceId="signatory"
                  value={signatoryOptions.find(opt => opt.value === formData.signatory) || null}
                  placeholder="Select signatory"
                  onChange={(option: SelectOption | null) => handleInputChange('signatory', option?.value || '')}
                  options={signatoryOptions}
                  formatOptionLabel={(option: SelectOption) => (
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs text-gray-500">{option.description}</div>
                    </div>
                  )}
                  className="w-full"
                />
              </FormItem>
            </div>
          </div>

          {/* Template Info Alert */}
          {formData.emailTemplate && (
            <Alert 
              className="mt-6" 
              type="info"
              title="Template Information"
            >
              {EMAIL_TEMPLATE_OPTIONS.find(opt => opt.value === formData.emailTemplate)?.description}
              {shouldShowPasswordFields && (
                <div className="mt-2 text-sm">
                  <strong>Note:</strong> SSID and Wi-Fi password fields are required for password change emails.
                </div>
              )}
            </Alert>
          )}

          {/* Submit Button */}
          <div className="flex justify-end mt-8">
            <Button
              variant="solid"
              size="lg"
              onClick={handleSubmit}
              loading={isSubmitting || isLoading}
              disabled={isSubmitting || isLoading}
              className="min-w-[120px]"
            >
              Send Email
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  )
}

export default EmailSender
