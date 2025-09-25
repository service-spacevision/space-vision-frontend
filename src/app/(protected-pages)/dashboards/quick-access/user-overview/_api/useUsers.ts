"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  apiCreateUser,
  apiGetUsers,
  apiUpdateUser,
  apiDeleteUser,
  apiChangePassword,
  type CreateUserRequest,
  type UpdateUserRequest,
  type ChangePasswordRequest,
  type GetUsersParams
} from '../_services/usersService'

// Query Keys
export const userKeys = {
  all: ['admin-users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params: GetUsersParams) => [...userKeys.lists(), params] as const,
}

// Get Users Query with pagination and filters
export const useUsers = (params: GetUsersParams = {}, enabled = true) => {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => apiGetUsers(params),
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  })
}

// Create User Mutation
export const useCreateUser = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (userData: CreateUserRequest) => apiCreateUser(userData),
    onSuccess: () => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ 
        queryKey: userKeys.all 
      })
    },
    onError: (error) => {
      console.error('Error creating user:', error)
    },
  })
}

// Update User Mutation
export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ userId, data }: { userId: number; data: UpdateUserRequest }) => 
      apiUpdateUser(userId, data),
    onSuccess: () => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ 
        queryKey: userKeys.all 
      })
    },
    onError: (error) => {
      console.error('Error updating user:', error)
    },
  })
}

// Delete User Mutation
export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (userId: number) => apiDeleteUser(userId),
    onSuccess: () => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries({ 
        queryKey: userKeys.all 
      })
    },
    onError: (error) => {
      console.error('Error deleting user:', error)
    },
  })
}

// Change Password Mutation
export const useChangePassword = () => {
  return useMutation({
    mutationFn: (data: ChangePasswordRequest) => apiChangePassword(data),
    onError: (error) => {
      console.error('Error changing password:', error)
    },
  })
}