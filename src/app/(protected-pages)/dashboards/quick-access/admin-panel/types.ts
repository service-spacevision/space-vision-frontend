export type UserRole = 'admin' | 'team' | 'dmt'

export interface User {
    id: string
    email: string
    role: UserRole
    createdAt: string
    updatedAt: string
    isActive: boolean
}

export interface CreateUserRequest {
    email: string
    password: string
    role: UserRole
}

export interface UpdateUserRequest {
    id: string
    role?: UserRole
    password?: string
    isActive?: boolean
}

export interface UserFilters {
    role?: UserRole
    search?: string
    isActive?: boolean
}

export interface ChangePasswordRequest {
    userId: string
    newPassword: string
}

export interface AdminPanelState {
    users: User[]
    filteredUsers: User[]
    filters: UserFilters
    isLoading: boolean
    isAddModalOpen: boolean
    isEditRoleModalOpen: boolean
    isChangePasswordModalOpen: boolean
    selectedUser: User | null
    error: string | null
}