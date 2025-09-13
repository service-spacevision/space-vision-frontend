import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PinGeneratorState {
    // UI State
    showTable: boolean
    isGenerating: boolean
    visiblePasswords: Set<string>
    
    // Success Modal State
    successModal: {
        isVisible: boolean
        pinsGenerated: number
        vesselName: string
    }
    
    // Actions
    setShowTable: (show: boolean) => void
    setIsGenerating: (generating: boolean) => void
    setVisiblePasswords: (visiblePasswords: Set<string>) => void
    togglePasswordVisibility: (pinId: string) => void
    showSuccessModal: (pinsGenerated: number, vesselName: string) => void
    hideSuccessModal: () => void
    reset: () => void
}

const initialState = {
    showTable: false,
    isGenerating: false,
    visiblePasswords: new Set<string>(),
    successModal: {
        isVisible: false,
        pinsGenerated: 0,
        vesselName: ''
    }
}

export const usePinGeneratorStore = create<PinGeneratorState>()(
    persist(
        (set, get) => ({
            ...initialState,

            setShowTable: (showTable) => set({ showTable }),
            
            setIsGenerating: (isGenerating) => set({ isGenerating }),
            
            setVisiblePasswords: (visiblePasswords) => set({ visiblePasswords }),
            
            togglePasswordVisibility: (pinId) => {
                const { visiblePasswords } = get()
                const newSet = new Set(visiblePasswords)
                if (newSet.has(pinId)) {
                    newSet.delete(pinId)
                } else {
                    newSet.add(pinId)
                }
                set({ visiblePasswords: newSet })
            },
            
            showSuccessModal: (pinsGenerated, vesselName) => {
                set({
                    successModal: {
                        isVisible: true,
                        pinsGenerated,
                        vesselName
                    }
                })
            },
            
            hideSuccessModal: () => {
                set({
                    successModal: {
                        ...get().successModal,
                        isVisible: false
                    }
                })
            },
            
            reset: () => set(initialState),
        }),
        {
            name: 'pin-generator-storage',
            partialize: (state) => ({
                showTable: state.showTable,
                // Don't persist sensitive data like visible passwords
            }),
            // Custom storage to handle Set serialization
            storage: {
                getItem: (key) => {
                    const item = localStorage.getItem(key)
                    if (!item) return null
                    
                    try {
                        const parsed = JSON.parse(item)
                        return parsed
                    } catch {
                        return null
                    }
                },
                setItem: (key, value) => {
                    localStorage.setItem(key, JSON.stringify(value))
                },
                removeItem: (key) => {
                    localStorage.removeItem(key)
                }
            }
        }
    )
)
