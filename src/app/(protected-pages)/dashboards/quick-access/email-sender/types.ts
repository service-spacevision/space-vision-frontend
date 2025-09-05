export type EmailTemplate = 'activation' | 'password-change' | 'ip-request' | 'otp-in'

export type Signatory = 'admin'

export interface EmailFormData {
  emailTemplate: EmailTemplate
  recipientEmail: string
  vesselName: string
  kitNumber: string
  subCustomer: string
  ssid: string
  wifiPassword: string
  signatory: Signatory
}

export interface EmailTemplateOption {
  value: EmailTemplate
  label: string
  description: string
}

export interface SignatoryOption {
  value: Signatory
  label: string
  description: string
}

export interface EmailSenderProps {
  onSendEmail: (data: EmailFormData) => Promise<void>
  onFormChange?: (data: Partial<EmailFormData>) => void
  isLoading?: boolean
}