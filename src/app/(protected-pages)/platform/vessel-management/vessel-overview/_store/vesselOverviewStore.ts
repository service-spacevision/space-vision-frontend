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
    isEditModalOpen: boolean
    isFilterModalOpen: boolean
    isDeleteModalOpen: boolean
    selectedVessel: Vessel | null
    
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
    
    // Edit modal actions
    openEditModal: (vessel: Vessel) => void
    closeEditModal: () => void
    
    // Filter modal actions
    openFilterModal: () => void
    closeFilterModal: () => void
    
    // Delete modal actions
    openDeleteModal: (vessel: Vessel) => void
    closeDeleteModal: () => void
    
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
            isEditModalOpen: false,
            isFilterModalOpen: false,
            isDeleteModalOpen: false,
            selectedVessel: null,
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
                    // Reset page when filtering (but not when changing page, pageSize, or sorting)
                    ...(key !== 'currentPage' && key !== 'pageSize' && key !== 'sortBy' && key !== 'sortOrder' ? { currentPage: 1 } : {})
                }
            })),

            resetFilters: () => set({ 
                filters: { ...defaultFilters }
            }),

            // Modal actions
            openAddModal: () => set({ isAddModalOpen: true }),
            closeAddModal: () => set({ isAddModalOpen: false }),

            // Edit modal actions
            openEditModal: (vessel) => set({ 
                isEditModalOpen: true, 
                selectedVessel: vessel 
            }),
            closeEditModal: () => set({ 
                isEditModalOpen: false, 
                selectedVessel: null 
            }),

            // Filter modal actions
            openFilterModal: () => set({ isFilterModalOpen: true }),
            closeFilterModal: () => set({ isFilterModalOpen: false }),

            // Delete modal actions
            openDeleteModal: (vessel) => set({ 
                isDeleteModalOpen: true, 
                selectedVessel: vessel 
            }),
            closeDeleteModal: () => set({ 
                isDeleteModalOpen: false, 
                selectedVessel: null 
            }),

            // Vessel actions
            addVessel: (vesselData) => {
                const newVessel: Vessel = {
                    id: Date.now(), // In real app, this would come from API
                    ...vesselData,
                    groupName: '', // This would come from API
                    deviceId: null,
                    status: 'active',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    isActive: true,
                }
                
                set((state) => ({
                    vessels: [...state.vessels, newVessel],
                    totalVessels: state.totalVessels + 1,
                    isAddModalOpen: false
                }))
            },

            updateVessel: (id, updates) => set((state) => ({
                vessels: state.vessels.map(vessel =>
                    vessel.id.toString() === id 
                        ? { ...vessel, ...updates, updatedAt: new Date().toISOString() }
                        : vessel
                )
            })),

            deleteVessel: (id) => set((state) => ({
                vessels: state.vessels.filter(vessel => vessel.id.toString() !== id),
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
