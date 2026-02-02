import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { VesselGroup, GroupFilterOptions, GetGroupedVesselsParams } from '../types'
import { defaultFilters } from '../utils'
import type { ViewMode } from '../_components/ViewToggle'

interface GroupOverviewState {
    // UI State
    isAddModalOpen: boolean
    isEditModalOpen: boolean
    isDeleteModalOpen: boolean
    selectedGroup: VesselGroup | null
    currentView: ViewMode

    // Filters
    filters: GroupFilterOptions
    treeViewFilters: GetGroupedVesselsParams

    // Actions
    updateFilter: <K extends keyof GroupFilterOptions>(key: K, value: GroupFilterOptions[K]) => void
    updateTreeViewFilter: <K extends keyof GetGroupedVesselsParams>(key: K, value: GetGroupedVesselsParams[K]) => void
    setCurrentView: (view: ViewMode) => void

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
            currentView: 'table' as ViewMode,
            filters: defaultFilters,
            treeViewFilters: {
                currentPage: 1,
                pageSize: 10
            },

            // Filter actions
            updateFilter: (key, value) => set((state) => ({
                filters: {
                    ...state.filters,
                    [key]: value,
                    // Reset page when changing search (except page itself)
                    ...(key !== 'page' ? { page: 1 } : {})
                }
            })),

            updateTreeViewFilter: (key, value) => set((state) => ({
                treeViewFilters: {
                    ...state.treeViewFilters,
                    [key]: value,
                    // Reset page when changing search (except page itself)
                    ...(key !== 'currentPage' && key !== 'pageSize' ? { currentPage: 1 } : {})
                }
            })),

            setCurrentView: (view) => set({ currentView: view }),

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
                currentView: state.currentView,
                treeViewFilters: state.treeViewFilters,
            }),
        }
    )
)
