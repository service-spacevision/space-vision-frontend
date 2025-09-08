import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { VesselGroup, GroupFilterOptions, AddGroupFormData, GroupStats } from '../types'
import { defaultFilters } from '../utils'

interface GroupOverviewState {
    // Data
    groups: VesselGroup[]
    filteredGroups: VesselGroup[]
    totalGroups: number
    stats: GroupStats
    
    // UI State
    isLoading: boolean
    isAddModalOpen: boolean
    isDeleteModalOpen: boolean
    selectedGroup: VesselGroup | null
    
    // Filters
    filters: GroupFilterOptions
    
    // Actions
    setGroups: (groups: VesselGroup[]) => void
    setFilteredGroups: (groups: VesselGroup[]) => void
    setLoading: (loading: boolean) => void
    setStats: (stats: GroupStats) => void
    setFilters: (filters: GroupFilterOptions) => void
    updateFilter: <K extends keyof GroupFilterOptions>(key: K, value: GroupFilterOptions[K]) => void
    resetFilters: () => void
    
    // Modal actions
    openAddModal: () => void
    closeAddModal: () => void
    openDeleteModal: (group: VesselGroup) => void
    closeDeleteModal: () => void
    
    // Group actions
    addGroup: (group: AddGroupFormData) => void
    updateGroup: (id: number, updates: Partial<VesselGroup>) => void
    deleteGroup: (id: number) => void
}

const initialStats: GroupStats = {
    totalGroups: 0,
    activeGroups: 0,
    inactiveGroups: 0,
    totalVessels: 0,
    averageVesselsPerGroup: 0
}

export const useGroupOverviewStore = create<GroupOverviewState>()(
    persist(
        (set, get) => ({
            // Initial state
            groups: [],
            filteredGroups: [],
            totalGroups: 0,
            stats: initialStats,
            isLoading: false,
            isAddModalOpen: false,
            isDeleteModalOpen: false,
            selectedGroup: null,
            filters: defaultFilters,

            // Data actions
            setGroups: (groups) => {
                const stats = {
                    totalGroups: groups.length,
                    activeGroups: groups.filter(g => g.status === 'active').length,
                    inactiveGroups: groups.filter(g => g.status === 'inactive').length,
                    totalVessels: groups.reduce((sum, g) => sum + g.vesselCount, 0),
                    averageVesselsPerGroup: groups.length > 0 ? 
                        Math.round((groups.reduce((sum, g) => sum + g.vesselCount, 0) / groups.length) * 10) / 10 : 0
                }
                
                set({ 
                    groups, 
                    totalGroups: groups.length,
                    stats
                })
            },

            setFilteredGroups: (filteredGroups) => set({ filteredGroups }),

            setLoading: (isLoading) => set({ isLoading }),

            setStats: (stats) => set({ stats }),

            // Filter actions
            setFilters: (filters) => set({ 
                filters: { ...defaultFilters, ...filters }
            }),

            updateFilter: (key, value) => set((state) => ({
                filters: {
                    ...state.filters,
                    [key]: value,
                    // Reset page when changing filters (except page itself)
                    ...(key !== 'page' ? { page: 1 } : {})
                }
            })),

            resetFilters: () => set({ 
                filters: { ...defaultFilters }
            }),

            // Modal actions
            openAddModal: () => set({ isAddModalOpen: true }),
            closeAddModal: () => set({ isAddModalOpen: false }),
            
            openDeleteModal: (group) => set({ 
                isDeleteModalOpen: true, 
                selectedGroup: group 
            }),
            closeDeleteModal: () => set({ 
                isDeleteModalOpen: false, 
                selectedGroup: null 
            }),

            // Group actions
            addGroup: (groupData) => {
                const newGroup: VesselGroup = {
                    id: Date.now(), // In real app, this would come from API
                    groupName: groupData.name,
                    ...groupData,
                    vesselCount: 0,
                    activeVessels: 0,
                    inactiveVessels: 0,
                    maintenanceVessels: 0,
                    totalDataUsage: 0,
                    status: 'active',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                }
                
                const currentGroups = get().groups
                const updatedGroups = [...currentGroups, newGroup]
                
                set(() => {
                    const stats = {
                        totalGroups: updatedGroups.length,
                        activeGroups: updatedGroups.filter(g => g.status === 'active').length,
                        inactiveGroups: updatedGroups.filter(g => g.status === 'inactive').length,
                        totalVessels: updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0),
                        averageVesselsPerGroup: updatedGroups.length > 0 ? 
                            Math.round((updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0) / updatedGroups.length) * 10) / 10 : 0
                    }
                    
                    return {
                        groups: updatedGroups,
                        totalGroups: updatedGroups.length,
                        stats,
                        isAddModalOpen: false
                    }
                })
            },

            updateGroup: (id, updates) => {
                const currentGroups = get().groups
                const updatedGroups = currentGroups.map(group =>
                    group.id === id 
                        ? { ...group, ...updates, updatedAt: new Date().toISOString() }
                        : group
                )
                
                set(() => {
                    const stats = {
                        totalGroups: updatedGroups.length,
                        activeGroups: updatedGroups.filter(g => g.status === 'active').length,
                        inactiveGroups: updatedGroups.filter(g => g.status === 'inactive').length,
                        totalVessels: updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0),
                        averageVesselsPerGroup: updatedGroups.length > 0 ? 
                            Math.round((updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0) / updatedGroups.length) * 10) / 10 : 0
                    }
                    
                    return {
                        groups: updatedGroups,
                        stats
                    }
                })
            },

            deleteGroup: (id) => {
                const currentGroups = get().groups
                const updatedGroups = currentGroups.filter(group => group.id !== id)
                
                set(() => {
                    const stats = {
                        totalGroups: updatedGroups.length,
                        activeGroups: updatedGroups.filter(g => g.status === 'active').length,
                        inactiveGroups: updatedGroups.filter(g => g.status === 'inactive').length,
                        totalVessels: updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0),
                        averageVesselsPerGroup: updatedGroups.length > 0 ? 
                            Math.round((updatedGroups.reduce((sum, g) => sum + g.vesselCount, 0) / updatedGroups.length) * 10) / 10 : 0
                    }
                    
                    return {
                        groups: updatedGroups,
                        totalGroups: updatedGroups.length,
                        stats,
                        isDeleteModalOpen: false,
                        selectedGroup: null
                    }
                })
            },
        }),
        {
            name: 'group-overview-storage',
            partialize: (state) => ({
                filters: state.filters,
            }),
        }
    )
)
