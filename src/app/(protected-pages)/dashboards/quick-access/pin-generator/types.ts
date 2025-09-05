export interface PinGeneratorFormData {
    vesselName: string
    kitpNumber: string
    numberOfPins: number
}

export interface StoredPin {
    id: string
    vesselName: string
    vesselKITP: string
    username: string
    password: string
    createdAt: Date
}

export interface PinGeneratorState {
    showTable: boolean
    generatedPins: StoredPin[]
    isGenerating: boolean
}