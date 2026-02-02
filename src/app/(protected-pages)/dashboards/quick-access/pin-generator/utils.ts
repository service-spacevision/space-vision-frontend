import { StoredPin, PinData } from './types'

/**
 * Transform API PinData to UI StoredPin format
 */
export const transformPinDataToStoredPin = (pinData: PinData): StoredPin => {
    return {
        id: pinData.id?.toString() || `${Date.now()}-${Math.random()}`,
        type: pinData.type,
        vesselName: pinData.vessel_name || 'N/A',
        vesselKITP: pinData.kitp || null,
        username: pinData.username,
        password: pinData.password,
        createdAt: pinData.created_at ? new Date(pinData.created_at) : new Date(),
        generatedBy: pinData.generated_by,
        vesselId: pinData.vessel_id,
        profile: pinData.profile,
        server: pinData.server,
        // Handle both string and number for limit_bytes_total
        limitBytesTotal: pinData.limit_bytes_total 
            ? typeof pinData.limit_bytes_total === 'number'
                ? pinData.limit_bytes_total.toString()
                : pinData.limit_bytes_total
            : undefined
    }
}

/**
 * Transform array of API PinData to UI StoredPin format
 */
export const transformPinDataArrayToStoredPins = (pinDataArray: PinData[]): StoredPin[] => {
    return pinDataArray.map(pinData => transformPinDataToStoredPin(pinData))
}