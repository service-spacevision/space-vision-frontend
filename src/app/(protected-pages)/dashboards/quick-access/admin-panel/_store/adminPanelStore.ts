import { create } from 'zustand'
import type { User, UserFilters, AdminPanelState, CreateUserRequest, UpdateUserRequest, ChangePasswordRequest } from '../types'

interface AdminPanelActions {
    // User management
    setUsers: (users: User[]) => void
    addUser: (user: CreateUserRequest) => Promise<void>
    updateUser: (request: UpdateUserRequest) => Promise<void>
    deleteUser: (userId: string) => Promise<void>
    changePassword: (request: ChangePasswordRequest) => Promise<void>
    
    // Filtering
    setFilters: (filters: Partial<UserFilters>) => void
    clearFilters: () => void
    applyFilters: () => void
    
    // Modal management
    openAddModal: () => void
    closeAddModal: () => void
    openEditRoleModal: (user: User) => void
    closeEditRoleModal: () => void
    openChangePasswordModal: (user: User) => void
    closeChangePasswordModal: () => void
    setSelectedUser: (user: User | null) => void
    
    // Loading and error states
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
    
    // Data fetching
    fetchUsers: () => Promise<void>
}

type AdminPanelStore = AdminPanelState & AdminPanelActions

// Mock data for development - replace with actual API calls
const mockUsers: User[] = [
    {
        id: '1',
        email: 'admin@spacevision.com',
        role: 'admin',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        isActive: true,
    },
    {
        id: '2',
        email: 'aali@space-vision.net',
        role: 'admin',
        createdAt: '2024-01-02T00:00:00Z',
        updatedAt: '2024-01-02T00:00:00Z',
        isActive: true,
    },
    {
        id: '3',
        email: 'afraa59@gmail.com',
        role: 'dmt',
        createdAt: '2024-01-03T00:00:00Z',
        updatedAt: '2024-01-03T00:00:00Z',
        isActive: true,
    },
    {
        id: '4',
        email: 'nk@space-vision.net',
        role: 'admin',
        createdAt: '2024-01-04T00:00:00Z',
        updatedAt: '2024-01-04T00:00:00Z',
        isActive: true,
    },
    {
        id: '5',
        email: 'ha@space-vision.net',
        role: 'team',
        createdAt: '2024-01-05T00:00:00Z',
        updatedAt: '2024-01-05T00:00:00Z',
        isActive: true,
    },
    {
        id: '6',
        email: 'ak@space-vision.net',
        role: 'team',
        createdAt: '2024-01-06T00:00:00Z',
        updatedAt: '2024-01-06T00:00:00Z',
        isActive: false,
    },
]

export const useAdminPanelStore = create<AdminPanelStore>((set, get) => ({
    // Initial state
    users: [],
    filteredUsers: [],
    filters: {},
    isLoading: false,
    isAddModalOpen: false,
    isEditRoleModalOpen: false,
    isChangePasswordModalOpen: false,
    selectedUser: null,
    error: null,

    // User management actions
    setUsers: (users) => {
        set({ users })
        get().applyFilters()
    },

    addUser: async (request) => {
        set({ isLoading: true, error: null })
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000))
            
            const newUser: User = {
                id: Date.now().toString(),
                email: request.email,
                role: request.role,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                isActive: true,
            }
            
            const currentUsers = get().users
            set({ users: [...currentUsers, newUser] })
            get().applyFilters()
            get().closeAddModal()
        } catch {
            set({ error: 'Failed to add user' })
        } finally {
            set({ isLoading: false })
        }
    },

    updateUser: async (request) => {
        set({ isLoading: true, error: null })
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500))
            
            const users = get().users.map(user =>
                user.id === request.id
                    ? { ...user, ...request, updatedAt: new Date().toISOString() }
                    : user
            )
            
            set({ users })
            get().applyFilters()
        } catch {
            set({ error: 'Failed to update user' })
        } finally {
            set({ isLoading: false })
        }
    },

    deleteUser: async (userId) => {
        set({ isLoading: true, error: null })
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500))
            
            const users = get().users.filter(user => user.id !== userId)
            set({ users })
            get().applyFilters()
        } catch {
            set({ error: 'Failed to delete user' })
        } finally {
            set({ isLoading: false })
        }
    },

    changePassword: async (request) => {
        set({ isLoading: true, error: null })
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500))
            
            // In a real app, this would make an API call to change password
            console.log('Changing password for user:', request.userId)
            get().closeChangePasswordModal()
        } catch {
            set({ error: 'Failed to change password' })
        } finally {
            set({ isLoading: false })
        }
    },

    // Filtering actions
    setFilters: (newFilters) => {
        const filters = { ...get().filters, ...newFilters }
        set({ filters })
        get().applyFilters()
    },

    clearFilters: () => {
        set({ filters: {} })
        get().applyFilters()
    },

    applyFilters: () => {
        const { users, filters } = get()
        let filtered = [...users]

        if (filters.role) {
            filtered = filtered.filter(user => user.role === filters.role)
        }

        if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            filtered = filtered.filter(user =>
                user.email.toLowerCase().includes(searchLower)
            )
        }

        if (filters.isActive !== undefined) {
            filtered = filtered.filter(user => user.isActive === filters.isActive)
        }

        set({ filteredUsers: filtered })
    },

    // Modal management
    openAddModal: () => set({ isAddModalOpen: true }),
    closeAddModal: () => set({ isAddModalOpen: false }),
    openEditRoleModal: (user) => set({ isEditRoleModalOpen: true, selectedUser: user }),
    closeEditRoleModal: () => set({ isEditRoleModalOpen: false, selectedUser: null }),
    openChangePasswordModal: (user) => set({ isChangePasswordModalOpen: true, selectedUser: user }),
    closeChangePasswordModal: () => set({ isChangePasswordModalOpen: false, selectedUser: null }),
    setSelectedUser: (user) => set({ selectedUser: user }),

    // Loading and error states
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    // Data fetching
    fetchUsers: async () => {
        set({ isLoading: true, error: null })
        try {
            // Simulate API call - replace with actual API
            await new Promise(resolve => setTimeout(resolve, 1000))
            set({ users: mockUsers })
            get().applyFilters()
        } catch {
            set({ error: 'Failed to fetch users' })
        } finally {
            set({ isLoading: false })
        }
    },
}))
