import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FilterOptions } from '@/app/(protected-pages)/dashboards/quick-access/vessel-status/types'

interface VesselStatusState {
    filters: FilterOptions
    isLoading: boolean
    
    // Actions
    setFilters: (filters: FilterOptions) => void
    updateFilter: <K extends keyof FilterOptions>(key: K, value: FilterOptions[K]) => void
    resetFilters: () => void
    setLoading: (loading: boolean) => void
}

const defaultFilters: FilterOptions = {
    dateRange: 'today',
    vessel: 'all-vessels',
    group: 'all-groups',
    startDate: null,
    endDate: null,
    page: 1,
    pageSize: 10 // Shared between table (10, 20, 30, 50, 100) and chart (6, 10, 12, 18, 24) views
}

export const useVesselStatusStore = create<VesselStatusState>()(
    persist(
        (set) => ({
            filters: defaultFilters,
            isLoading: false,

            setFilters: (filters) => set({ 
                filters: { ...defaultFilters, ...filters }
            }),

            updateFilter: (key, value) => set((state) => ({
                filters: {
                    ...state.filters,
                    [key]: value,
                    // Reset custom dates if switching away from custom
                    ...(key === 'dateRange' && value !== 'custom' ? {
                        startDate: null,
                        endDate: null
                    } : {})
                }
            })),

            resetFilters: () => set({ 
                filters: { ...defaultFilters }
            }),

            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: 'vessel-status-storage',
            partialize: (state) => ({
                filters: state.filters,
            }),
        }
    )
)
