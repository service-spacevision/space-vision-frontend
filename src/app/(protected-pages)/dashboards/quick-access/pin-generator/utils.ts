import { StoredPin, PinData } from './types'

/**
 * Transform API PinData to UI StoredPin format
 */
export const transformPinDataToStoredPin = (pinData: PinData, vesselName?: string): StoredPin => {
    return {
        id: pinData.id?.toString() || `${Date.now()}-${Math.random()}`,
        vesselName: vesselName || pinData.vessel_name || 'Unknown Vessel',
        vesselKITP: pinData.kitp,
        username: pinData.username,
        password: pinData.password,
        createdAt: pinData.created_at ? new Date(pinData.created_at) : new Date(),
        generatedBy: pinData.generated_by,
        vesselId: pinData.vessel_id
    }
}

/**
 * Transform array of API PinData to UI StoredPin format
 */
export const transformPinDataArrayToStoredPins = (pinDataArray: PinData[], vesselName?: string): StoredPin[] => {
    return pinDataArray.map(pinData => transformPinDataToStoredPin(pinData, vesselName))
}

/**
 * Generate a random password with special characters
 */
export const generatePassword = (): string => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
    let password = ''
    for (let i = 0; i < 8; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
}

/**
 * Generate a random username
 */
export const generateUsername = (): string => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
    let username = ''
    for (let i = 0; i < 6; i++) {
        username += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return username
}

/**
 * Generate multiple PINs based on vessel info (for fallback/demo purposes)
 */
export const generatePins = (
    vesselName: string,
    kitpNumber: string,
    numberOfPins: number
): StoredPin[] => {
    const pins: StoredPin[] = []
    
    for (let i = 0; i < numberOfPins; i++) {
        pins.push({
            id: `${Date.now()}-${i}`,
            vesselName,
            vesselKITP: kitpNumber,
            username: generateUsername(),
            password: generatePassword(),
            createdAt: new Date()
        })
    }
    
    return pins
}

/**
 * Mock API delay for demonstration
 */
export const delay = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms))
}