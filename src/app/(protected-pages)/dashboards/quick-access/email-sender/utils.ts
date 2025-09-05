import { EmailTemplateOption, SignatoryOption, EmailFormData } from './types'

export const EMAIL_TEMPLATE_OPTIONS: EmailTemplateOption[] = [
  {
    value: 'activation',
    label: 'Activation',
    description: 'Send activation email to vessel'
  },
  {
    value: 'password-change',
    label: 'Password Change',
    description: 'Send password change notification'
  },
  {
    value: 'ip-request',
    label: 'IP Request',
    description: 'Send IP configuration request'
  },
  {
    value: 'otp-in',
    label: 'OTP In',
    description: 'Send one-time password'
  }
]

export const SIGNATORY_OPTIONS: SignatoryOption[] = [
  {
    value: 'admin',
    label: 'Admin',
    description: 'Administrator signature'
  }
]

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateForm = (data: Partial<EmailFormData>): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {}

  if (!data.emailTemplate) {
    errors.emailTemplate = 'Email template is required'
  }

  if (!data.recipientEmail) {
    errors.recipientEmail = 'Recipient email is required'
  } else if (!validateEmail(data.recipientEmail)) {
    errors.recipientEmail = 'Please enter a valid email address'
  }

  if (!data.vesselName) {
    errors.vesselName = 'Vessel name is required'
  }

  if (!data.kitNumber) {
    errors.kitNumber = 'KIT number is required'
  }

  if (!data.subCustomer) {
    errors.subCustomer = 'Sub customer is required'
  }

  if (!data.signatory) {
    errors.signatory = 'Signatory is required'
  }

  // Conditional validation for password change template
  if (data.emailTemplate === 'password-change') {
    if (!data.ssid) {
      errors.ssid = 'SSID is required for password change'
    }
    if (!data.wifiPassword) {
      errors.wifiPassword = 'Wi-Fi password is required for password change'
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}