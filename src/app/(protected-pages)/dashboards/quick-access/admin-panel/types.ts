export interface User {
    id: number
    email: string
    fullName: string
    username: string
    roleId: number
    organizationId: number
    isActive: boolean
    createdAt: string
    updatedAt: string
}

export interface CreateUserRequest {
    email: string
    password: string
    fullName: string
    username: string
    roleId: number
    organizationId: number
}