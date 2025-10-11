import { create } from 'zustand'
import { MikrotikVessel } from '../types'

interface MikrotikVesselsState {
    isAddModalOpen: boolean
    isEditModalOpen: boolean
    selectedVessel: MikrotikVessel | null
}

interface MikrotikVesselsActions {
    // Modal management
    openAddModal: () => void
    closeAddModal: () => void
    openEditModal: (vessel: MikrotikVessel) => void
    closeEditModal: () => void
    clearSelectedVessel: () => void
}

type MikrotikVesselsStore = MikrotikVesselsState & MikrotikVesselsActions

export const useMikrotikVesselsStore = create<MikrotikVesselsStore>((set) => ({
    // Initial state
    isAddModalOpen: false,
    isEditModalOpen: false,
    selectedVessel: null,

    // Modal management
    openAddModal: () => set({ isAddModalOpen: true }),
    closeAddModal: () => set({ isAddModalOpen: false }),
    openEditModal: (vessel: MikrotikVessel) => set({ 
        isEditModalOpen: true, 
        selectedVessel: vessel 
    }),
    closeEditModal: () => set({ 
        isEditModalOpen: false, 
        selectedVessel: null 
    }),
    clearSelectedVessel: () => set({ selectedVessel: null }),
}))