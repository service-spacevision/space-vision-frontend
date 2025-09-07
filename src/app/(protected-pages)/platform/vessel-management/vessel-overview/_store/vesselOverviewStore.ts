import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Vessel, VesselFilterOptions, AddVesselFormData } from '../types'
import { defaultFilters } from '../utils'

interface VesselOverviewState {
    // Data
    vessels: Vessel[]
    filteredVessels: Vessel[]
    totalVessels: number
    
    // UI State
    isLoading: boolean
    isAddModalOpen: boolean
    isFilterSidebarOpen: boolean
    
    // Filters
    filters: VesselFilterOptions
    
    // Actions
    setVessels: (vessels: Vessel[]) => void
    setFilteredVessels: (vessels: Vessel[]) => void
    setLoading: (loading: boolean) => void
    setFilters: (filters: VesselFilterOptions) => void
    updateFilter: <K extends keyof VesselFilterOptions>(key: K, value: VesselFilterOptions[K]) => void
    resetFilters: () => void
    
    // Modal actions
    openAddModal: () => void
    closeAddModal: () => void
    
    // Sidebar actions
    openFilterSidebar: () => void
    closeFilterSidebar: () => void
    
    // Vessel actions
    addVessel: (vessel: AddVesselFormData) => void
    updateVessel: (id: string, updates: Partial<Vessel>) => void
    deleteVessel: (id: string) => void
}

export const useVesselOverviewStore = create<VesselOverviewState>()(
    persist(
        (set) => ({
            // Initial state
            vessels: [],
            filteredVessels: [],
            totalVessels: 0,
            isLoading: false,
            isAddModalOpen: false,
            isFilterSidebarOpen: false,
            filters: defaultFilters,

            // Data actions
            setVessels: (vessels) => set({ 
                vessels, 
                totalVessels: vessels.length 
            }),

            setFilteredVessels: (filteredVessels) => set({ 
                filteredVessels 
            }),

            setLoading: (isLoading) => set({ isLoading }),

            // Filter actions
            setFilters: (filters) => set({ 
                filters: { ...defaultFilters, ...filters }
            }),

            updateFilter: (key, value) => set((state) => ({
                filters: {
                    ...state.filters,
                    [key]: value,
                    // Reset page when filtering
                    ...(key !== 'page' && key !== 'pageSize' ? { page: 1 } : {}),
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

            // Modal actions
            openAddModal: () => set({ isAddModalOpen: true }),
            closeAddModal: () => set({ isAddModalOpen: false }),

            // Sidebar actions
            openFilterSidebar: () => set({ isFilterSidebarOpen: true }),
            closeFilterSidebar: () => set({ isFilterSidebarOpen: false }),

            // Vessel actions
            addVessel: (vesselData) => {
                const newVessel: Vessel = {
                    id: Date.now().toString(), // In real app, this would come from API
                    ...vesselData,
                    status: 'active',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                }
                
                set((state) => ({
                    vessels: [...state.vessels, newVessel],
                    totalVessels: state.totalVessels + 1,
                    isAddModalOpen: false
                }))
            },

            updateVessel: (id, updates) => set((state) => ({
                vessels: state.vessels.map(vessel =>
                    vessel.id === id 
                        ? { ...vessel, ...updates, updatedAt: new Date().toISOString() }
                        : vessel
                )
            })),

            deleteVessel: (id) => set((state) => ({
                vessels: state.vessels.filter(vessel => vessel.id !== id),
                totalVessels: state.totalVessels - 1
            })),
        }),
        {
            name: 'vessel-overview-storage',
            partialize: (state) => ({
                filters: state.filters,
            }),
        }
    )
)
