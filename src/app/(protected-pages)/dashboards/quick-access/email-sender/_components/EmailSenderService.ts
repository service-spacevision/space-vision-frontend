import { EmailFormData } from '../types'

export class EmailSenderService {
  static async sendEmail(data: EmailFormData): Promise<{ success: boolean; message: string }> {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure for demo purposes
        const success = Math.random() > 0.1 // 90% success rate
        
        if (success) {
          resolve({
            success: true,
            message: `Email sent successfully to ${data.recipientEmail}`
          })
        } else {
          reject(new Error('Failed to send email. Please try again.'))
        }
      }, 2000) // Simulate 2 second delay
    })
  }

  static validateEmailData(data: Partial<EmailFormData>): boolean {
    const requiredFields = ['emailTemplate', 'recipientEmail', 'vesselName', 'kitNumber', 'subCustomer', 'signatory']
    
    for (const field of requiredFields) {
      if (!data[field as keyof EmailFormData]) {
        return false
      }
    }

    // Additional validation for password change emails
    if (data.emailTemplate === 'password-change') {
      if (!data.ssid || !data.wifiPassword) {
        return false
      }
    }

    return true
  }

  static getEmailTemplate(templateType: string): string {
    const templates = {
      activation: 'activation-email-template',
      'password-change': 'password-change-email-template',
      'ip-request': 'ip-request-email-template',
      'otp-in': 'otp-email-template'
    }

    return templates[templateType as keyof typeof templates] || 'default-template'
  }
}
