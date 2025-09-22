import { create } from 'zustand'

interface AdminPanelState {
    isAddModalOpen: boolean
}

interface AdminPanelActions {
    // Modal management
    openAddModal: () => void
    closeAddModal: () => void
}

type AdminPanelStore = AdminPanelState & AdminPanelActions

export const useAdminPanelStore = create<AdminPanelStore>((set) => ({
    // Initial state
    isAddModalOpen: false,

    // Modal management
    openAddModal: () => set({ isAddModalOpen: true }),
    closeAddModal: () => set({ isAddModalOpen: false }),
}))
