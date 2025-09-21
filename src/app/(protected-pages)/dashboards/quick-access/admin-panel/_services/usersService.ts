import ApiService from '@/services/ApiService'

export interface CreateUserRequest {
  email: string
  password: string
  fullName: string
  username: string
  roleId: number
  organizationId: number
}

export interface CreateUserResponse {
  success: boolean
  data: {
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
  message?: string
}

export const apiCreateUser = async (userData: CreateUserRequest): Promise<CreateUserResponse> => {
  const response = await ApiService.fetchDataWithAxios<CreateUserResponse, CreateUserRequest>({
    url: '/api/auth/signup',
    method: 'POST',
    data: userData,
  })
  return response
}

// Get all users - assuming there's an endpoint for this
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

export interface GetUsersResponse {
  success: boolean
  data: User[]
  pagination?: {
    total: number
    page: number
    pageSize: number
  }
}

export const apiGetUsers = async (): Promise<GetUsersResponse> => {
  const response = await ApiService.fetchDataWithAxios<GetUsersResponse>({
    url: '/api/users',
    method: 'GET',
  })
  return response
}

// Update user - for role changes, status changes, etc.
export interface UpdateUserRequest {
  id: number
  roleId?: number
  isActive?: boolean
  fullName?: string
  username?: string
}

export const apiUpdateUser = async (userId: number, userData: Omit<UpdateUserRequest, 'id'>): Promise<CreateUserResponse> => {
  const response = await ApiService.fetchDataWithAxios<CreateUserResponse, Omit<UpdateUserRequest, 'id'>>({
    url: `/api/users/${userId}`,
    method: 'PUT',
    data: userData,
  })
  return response
}

// Delete user
export const apiDeleteUser = async (userId: number): Promise<{ success: boolean; message?: string }> => {
  const response = await ApiService.fetchDataWithAxios<{ success: boolean; message?: string }>({
    url: `/api/users/${userId}`,
    method: 'DELETE',
  })
  return response
}

// Change password
export interface ChangePasswordRequest {
  userId: number
  newPassword: string
}

export const apiChangePassword = async (data: ChangePasswordRequest): Promise<{ success: boolean; message?: string }> => {
  const response = await ApiService.fetchDataWithAxios<{ success: boolean; message?: string }, { newPassword: string }>({
    url: `/api/users/${data.userId}/change-password`,
    method: 'PUT',
    data: { newPassword: data.newPassword },
  })
  return response
}