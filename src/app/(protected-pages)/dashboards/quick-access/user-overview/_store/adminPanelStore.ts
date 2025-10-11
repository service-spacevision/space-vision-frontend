import { create } from 'zustand'

interface User {
    id: string
    email: string
    // Add other user properties as needed
}

interface ChangePasswordParams {
    userId: string
    newPassword: string
}

interface AdminPanelState {
    isAddModalOpen: boolean
    isChangePasswordModalOpen: boolean
    selectedUser: User | null
    isLoading: boolean
}

interface AdminPanelActions {
    // Modal management
    openAddModal: () => void
    closeAddModal: () => void
    openChangePasswordModal: (user: User) => void
    closeChangePasswordModal: () => void
    
    // User actions
    changePassword: (params: ChangePasswordParams) => Promise<void>
}

type AdminPanelStore = AdminPanelState & AdminPanelActions

export const useAdminPanelStore = create<AdminPanelStore>((set) => ({
    // Initial state
    isAddModalOpen: false,
    isChangePasswordModalOpen: false,
    selectedUser: null,
    isLoading: false,

    // Modal management
    openAddModal: () => set({ isAddModalOpen: true }),
    closeAddModal: () => set({ isAddModalOpen: false }),
    openChangePasswordModal: (user: User) => set({ 
        isChangePasswordModalOpen: true, 
        selectedUser: user 
    }),
    closeChangePasswordModal: () => set({ 
        isChangePasswordModalOpen: false, 
        selectedUser: null 
    }),
    
    // User actions
    changePassword: async (params: ChangePasswordParams) => {
        set({ isLoading: true })
        try {
            // TODO: Implement the actual API call here
            // await apiChangePassword(params)
            console.log('Changing password for user:', params.userId)
            
            // Close modal after successful password change
            set({ 
                isChangePasswordModalOpen: false, 
                selectedUser: null,
                isLoading: false 
            })
        } catch (error) {
            console.error('Failed to change password:', error)
            set({ isLoading: false })
            throw error
        }
    },
}))
