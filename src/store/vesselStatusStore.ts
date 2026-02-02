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
    dateRange: 'this-month',
    vessel: 'all-vessels',
    group: 'All Groups',
    startDate: null,
    endDate: null,
    page: 1,
    pageSize: 10, // Shared between table (10, 20, 30, 50, 100) and chart (6, 10, 12, 18, 24) views
    search: '' // Global search for vessel name and kit number
}

export const useVesselStatusStore = create<VesselStatusState>()(
    persist(
        (set) => ({
            filters: defaultFilters,
            isLoading: false,

            setFilters: (filters) => {
                const newFilters = { ...defaultFilters, ...filters }
                set({ filters: newFilters })
            },

            updateFilter: (key, value) => {
                set((state) => {
                    const newFilters = {
                        ...state.filters,
                        [key]: value,
                        // Reset custom dates if switching away from custom
                        ...(key === 'dateRange' && value !== 'custom' ? {
                            startDate: null,
                            endDate: null
                        } : {}),
                        // Reset vessel selection when group changes
                        ...(key === 'group' ? { vessel: 'all-vessels' } : {})
                    }
                    
                    return { filters: newFilters }
                })
            },

            resetFilters: () => {
                const newFilters = { ...defaultFilters }
                set({ filters: newFilters })
            },

            setLoading: (isLoading) => set({ isLoading }),
        }),
        {
            name: 'vessel-status-storage',
            partialize: (state) => ({
                filters: state.filters,
            }),
            // Custom serialization to handle Date objects
            storage: {
                getItem: (key) => {
                    const item = localStorage.getItem(key)
                    if (!item) return null
                    
                    try {
                        const parsed = JSON.parse(item)
                        // Convert date strings back to Date objects
                        if (parsed.state?.filters) {
                            const filters = parsed.state.filters
                            if (filters.startDate && typeof filters.startDate === 'string') {
                                filters.startDate = new Date(filters.startDate)
                            }
                            if (filters.endDate && typeof filters.endDate === 'string') {
                                filters.endDate = new Date(filters.endDate)
                            }
                        }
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
