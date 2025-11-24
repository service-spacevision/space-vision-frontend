import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { GetPinsParams } from '../types'

interface PinGeneratorState {
    // UI State
    showTable: boolean
    isGenerating: boolean
    visiblePasswords: Set<string>
    
    // Pagination State
    currentPage: number
    pageSize: number
    
    // Filter State
    filters: Omit<GetPinsParams, 'page' | 'pageSize'>
    
    // Success Modal State
    successModal: {
        isVisible: boolean
        pinsGenerated: number
        vesselName: string
    }
    
    // Actions
    setShowTable: (show: boolean) => void
    toggleShowTable: () => void
    setIsGenerating: (generating: boolean) => void
    setVisiblePasswords: (visiblePasswords: Set<string>) => void
    togglePasswordVisibility: (pinId: string) => void
    setCurrentPage: (page: number) => void
    setPageSize: (size: number) => void
    setFilters: (filters: Omit<GetPinsParams, 'page' | 'pageSize'>) => void
    updateFilter: <K extends keyof Omit<GetPinsParams, 'page' | 'pageSize'>>(
        key: K,
        value: Omit<GetPinsParams, 'page' | 'pageSize'>[K]
    ) => void
    clearFilters: () => void
    showSuccessModal: (pinsGenerated: number, vesselName: string) => void
    hideSuccessModal: () => void
    reset: () => void
}

const initialState = {
    showTable: false,
    isGenerating: false,
    visiblePasswords: new Set<string>(),
    currentPage: 1,
    pageSize: 10,
    filters: {},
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
            
            toggleShowTable: () => set((state) => ({ showTable: !state.showTable })),
            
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

            setCurrentPage: (currentPage) => set({ currentPage }),
            
            setPageSize: (pageSize) => set({ pageSize }),
            
            setFilters: (filters) => set({ filters, currentPage: 1 }), // Reset to page 1 when filters change
            
            updateFilter: (key, value) => {
                const { filters } = get()
                const newFilters = { ...filters }
                if (value === undefined || value === null || value === '') {
                    delete newFilters[key]
                } else {
                    newFilters[key] = value
                }
                set({ filters: newFilters, currentPage: 1 })
            },
            
            clearFilters: () => set({ filters: {}, currentPage: 1 }),
            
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
                currentPage: state.currentPage,
                pageSize: state.pageSize,
                filters: state.filters,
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
