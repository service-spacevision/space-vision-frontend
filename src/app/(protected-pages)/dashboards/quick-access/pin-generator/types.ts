export interface PinGeneratorFormData {
    vesselName: string
    vesselId?: number // Add vessel ID for unique identification
    kitpNumber: string
    numberOfPins: number
}

// API Types
export interface GeneratePinRequest {
    vessel_id: number
    kitp: string
    number_of_pins_to_generate: number
}

export interface PinData {
    id?: number
    username: string
    password: string
    kitp: string
    vessel_id: number
    vessel_name?: string | null
    generated_by?: string
    created_at?: string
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
}

// UI Types
export interface StoredPin {
    id: string
    vesselName: string
    vesselKITP: string
    username: string
    password: string
    createdAt: Date
    generatedBy?: string
    vesselId?: number
}

export interface PinGeneratorState {
    showTable: boolean
    generatedPins: StoredPin[]
    isGenerating: boolean
}