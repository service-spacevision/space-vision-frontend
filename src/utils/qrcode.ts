import QRCode from 'qrcode'

/**
 * Generate QR code data URL from a given text/URL
 * @param text - The text or URL to encode in the QR code
 * @param options - QR code generation options
 * @returns Promise<string> - Data URL of the generated QR code
 */
export const generateQRCodeDataURL = async (
  text: string,
  options?: {
    width?: number
    margin?: number
    color?: {
      dark?: string
      light?: string
    }
  }
): Promise<string> => {
  try {
    const defaultOptions = {
      width: 256,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      ...options
    }

    const dataUrl = await QRCode.toDataURL(text, defaultOptions)
    return dataUrl
  } catch (error) {
    console.error('Error generating QR code:', error)
    throw new Error('Failed to generate QR code')
  }
}

/**
 * Generate QR code as SVG string
 * @param text - The text or URL to encode in the QR code
 * @param options - QR code generation options
 * @returns Promise<string> - SVG string of the generated QR code
 */
export const generateQRCodeSVG = async (
  text: string,
  options?: {
    width?: number
    margin?: number
    color?: {
      dark?: string
      light?: string
    }
  }
): Promise<string> => {
  try {
    const defaultOptions = {
      width: 256,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      },
      ...options
    }

    const svgString = await QRCode.toString(text, {
      type: 'svg',
      ...defaultOptions
    })
    return svgString
  } catch (error) {
    console.error('Error generating QR code SVG:', error)
    throw new Error('Failed to generate QR code SVG')
  }
}

/**
 * Validate TOTP URL format
 * @param totpUrl - The TOTP URL to validate
 * @returns boolean - Whether the URL is valid
 */
export const isValidTOTPUrl = (totpUrl: string): boolean => {
  try {
    const url = new URL(totpUrl)
    return url.protocol === 'otpauth:' && url.pathname.includes('totp')
  } catch {
    return false
  }
}

/**
 * Extract TOTP parameters from URL
 * @param totpUrl - The TOTP URL to parse
 * @returns Object containing TOTP parameters
 */
export const parseTOTPUrl = (totpUrl: string) => {
  try {
    const url = new URL(totpUrl)
    const params = new URLSearchParams(url.search)
    
    return {
      issuer: params.get('issuer'),
      secret: params.get('secret'),
      algorithm: params.get('algorithm') || 'SHA1',
      digits: parseInt(params.get('digits') || '6'),
      period: parseInt(params.get('period') || '30'),
      label: decodeURIComponent(url.pathname.replace('/totp/', ''))
    }
  } catch (error) {
    console.error('Error parsing TOTP URL:', error)
    return null
  }
}