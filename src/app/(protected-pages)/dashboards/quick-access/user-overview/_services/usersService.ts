import ApiService from '@/services/ApiService'

export interface CreateUserRequest {
  email: string
  password: string
  fullName: string
  username: string
  roleId: number
  organizationId?: number
}

export interface CreateUserResponse {
  success: boolean
  data: {
    id: number
    email: string
    fullName: string
    username: string
    roleId: number
    organizationId: number | null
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

// Get all users with pagination
export interface User {
  id: number
  email: string
  password: string
  fullName: string
  username: string
  roleId: number
  isActive: boolean
  isEmailVerified: boolean
  emailVerificationToken: string | null
  passwordResetToken: string | null
  passwordResetExpires: string | null
  mfaEnabled: boolean
  mfaRegenerate: boolean
  mfaSecret: string | null
  lastLoginAt: string | null
  profilePicture: string | null
  bio: string | null
  preferences: Record<string, unknown> | null
  organizationId: number | null
  createdBy: number | null
  updatedBy: number | null
  createdAt: string
  updatedAt: string
  role: {
    id: number,
    name: string,
    displayName: string

  }
}

export interface GetUsersResponse {
  success: boolean
  message: string
  data: User[]
  pagination: {
    total: number
    page: number
    pageSize: number
  }
}

export interface GetUsersParams {
  page?: number
  pageSize?: number
  search?: string
}

export const apiGetUsers = async (params: GetUsersParams = {}): Promise<GetUsersResponse> => {
  const searchParams = new URLSearchParams()
  
  if (params.page) searchParams.append('currentPage', params.page.toString())
  if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString())
  if (params.search) searchParams.append('search', params.search)

  const queryString = searchParams.toString()
  const url = `/api/users/all${queryString ? `?${queryString}` : ''}`

  const response = await ApiService.fetchDataWithAxios<GetUsersResponse>({
    url,
    method: 'GET',
  })
  return response
}

// Update user - for role changes, status changes, etc.
export interface UpdateUserRequest {
  fullName?: string
  username?: string
  profilePicture?: string
  bio?: string
  preferences?: Record<string, unknown>
  isActive?: boolean
  roleId?: number
  password?: string
  mfaEnabled?: boolean
  mfaRegenerate?: boolean
}

export interface UpdateUserResponse {
  success: boolean
  message?: string
  data?: Partial<User>
}

export const apiUpdateUser = async (userId: number, userData: UpdateUserRequest): Promise<UpdateUserResponse> => {
  const response = await ApiService.fetchDataWithAxios<UpdateUserResponse, UpdateUserRequest>({
    url: `/api/users/update-by-id?id=${userId}`,
    method: 'PATCH',
    data: userData,
  })
  return response
}

// Delete user
export const apiDeleteUser = async (userId: number): Promise<{ success: boolean; message?: string }> => {
  const response = await ApiService.fetchDataWithAxios<{ success: boolean; message?: string }>({
    url: `/api/users/account?id=${userId}`,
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
  const response = await ApiService.fetchDataWithAxios<{ success: boolean; message?: string }, { password: string }>({
    url: `/api/users/update-by-id?id=${data.userId}`,
    method: 'PATCH',
    data: { password: data.newPassword },
  })
  return response
}