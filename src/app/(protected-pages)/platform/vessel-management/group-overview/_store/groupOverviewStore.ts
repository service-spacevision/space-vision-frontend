import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { VesselGroup, GroupFilterOptions } from '../types'
import { defaultFilters } from '../utils'

interface GroupOverviewState {
    // UI State
    isAddModalOpen: boolean
    isEditModalOpen: boolean
    isDeleteModalOpen: boolean
    selectedGroup: VesselGroup | null

    // Filters
    filters: GroupFilterOptions

    // Actions
    updateFilter: <K extends keyof GroupFilterOptions>(key: K, value: GroupFilterOptions[K]) => void

    // Modal actions
    openAddModal: () => void
    closeAddModal: () => void
    openEditModal: (group: VesselGroup) => void
    closeEditModal: () => void
    openDeleteModal: (group: VesselGroup) => void
    closeDeleteModal: () => void
}

export const useGroupOverviewStore = create<GroupOverviewState>()(
    persist(
        (set) => ({
            // Initial state
            isAddModalOpen: false,
            isEditModalOpen: false,
            isDeleteModalOpen: false,
            selectedGroup: null,
            filters: defaultFilters,

            // Filter actions
            updateFilter: (key, value) => set((state) => ({
                filters: {
                    ...state.filters,
                    [key]: value,
                    // Reset page when changing search (except page itself)
                    ...(key !== 'page' ? { page: 1 } : {})
                }
            })),

            // Modal actions
            openAddModal: () => set({ isAddModalOpen: true }),
            closeAddModal: () => set({ isAddModalOpen: false }),

            openEditModal: (group) => set({
                isEditModalOpen: true,
                selectedGroup: group
            }),
            closeEditModal: () => set({
                isEditModalOpen: false,
                selectedGroup: null
            }),

            openDeleteModal: (group) => set({
                isDeleteModalOpen: true,
                selectedGroup: group
            }),
            closeDeleteModal: () => set({
                isDeleteModalOpen: false,
                selectedGroup: null
            }),
        }),
        {
            name: 'group-overview-storage',
            partialize: (state) => ({
                filters: state.filters,
            }),
        }
    )
)
