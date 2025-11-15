export interface PinGeneratorFormData {
    type: 'mikrotik' | 'other'
    vesselName: string
    vesselId?: number // Add vessel ID for unique identification
    kitpNumber: string
    numberOfPins: number
    accessType: 'crew' | 'system'
}

// API Types
export interface GeneratePinRequest {
    type: 'mikrotik' | 'other'
    vessel_id: number
    vessel_name: string
    kitp?: string // Optional for mikrotik type
    number_of_pins_to_generate: number
    access_type: 'crew' | 'system'
}

export interface PinData {
    id?: number
    type: 'mikrotik' | 'other'
    username: string
    password: string
    kitp: string | null
    vessel_id: number
    vessel_name?: string | null
    generated_by?: string
    created_at?: string
    access_type?: 'crew' | 'system'
}

export interface GeneratePinResponse {
    success: boolean
    message: string
    data: PinData[]
}

export interface PaginationData {
    total: number
    page: number
    pageSize: number
    totalPages?: number
}

export interface GetPinsResponse {
    success: boolean
    message: string
    data: PinData[]
    pagination: PaginationData
}

export interface GetPinsParams {
    page?: number
    pageSize?: number
    type?: 'mikrotik' | 'other'
    vessel_id?: number
    username?: string
    vessel_name?: string
    access_type?: 'crew' | 'system'
    // generated_by?: string
}

// Mikrotik Vessels Types
export interface MikrotikVessel {
    id: number
    vesselName: string
    routerIp: string
    apiPort: number
    createdAt: string
    updatedAt: string
}

export interface MikrotikVesselsResponse {
    success: boolean
    message: string
    data: MikrotikVessel[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

// UI Types
export interface StoredPin {
    id: string
    type: 'mikrotik' | 'other' | 'crew' | 'system'
    vesselName: string
    vesselKITP: string | null
    username: string
    password: string
    createdAt: Date
    generatedBy?: string
    vesselId?: number
    accessType?: 'crew' | 'system'
}

export interface PinGeneratorState {
    showTable: boolean
    generatedPins: StoredPin[]
    isGenerating: boolean
}