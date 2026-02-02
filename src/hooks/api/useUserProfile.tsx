"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { 
  apiGetUserProfile,
  apiUpdateUserProfile,
  apiChangePassword,
  type UpdateUserProfileRequest,
  type GetUserProfileResponse,
  type UpdateUserProfileResponse,
  type ChangePasswordRequest
} from '@/services/UserProfileService'
import { Notification, toast } from '@/components/ui'

// Query Keys
export const userProfileKeys = {
  all: ['user-profile'] as const,
  profile: () => [...userProfileKeys.all, 'profile'] as const,
}

// Get User Profile Query
export const useUserProfile = (enabled = true) => {
  return useQuery({
    queryKey: userProfileKeys.profile(),
    queryFn: () => apiGetUserProfile(),
    enabled,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
    select: (data: GetUserProfileResponse) => data.data, // Extract the user data from the response
  })
}

// Update User Profile Mutation
export const useUpdateUserProfile = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (profileData: UpdateUserProfileRequest) => apiUpdateUserProfile(profileData),
    onSuccess: (response: UpdateUserProfileResponse) => {
      // Invalidate and refetch user profile
      queryClient.invalidateQueries({ 
        queryKey: userProfileKeys.all 
      })
      
      // Optionally update the cache directly if the response contains the updated data
      if (response.data) {
        queryClient.setQueryData(userProfileKeys.profile(), (oldData: GetUserProfileResponse | undefined) => {
          if (oldData) {
            return {
              ...oldData,
              data: {
                ...oldData.data,
                ...response.data
              }
            }
          }
          return oldData
        })
      }
      
      // Show success notification with additional MFA info if totpUrl is present
      const successMessage = response.data?.totpUrl 
        ? "Profile updated successfully. Please scan the QR code with your authenticator app."
        : "Your profile has been updated successfully."
        
      toast.push(
        <Notification title="Profile Updated" type="success">
          {successMessage}
        </Notification>
      )
    },
    onError: (error) => {
      console.error('Error updating user profile:', error)
      toast.push(
        <Notification title="Update Failed" type="danger">
          There was an error updating your profile. Please try again later.
        </Notification>
      )
    },
  })
}

// Change Password Mutation
export const useChangePassword = () => {
  return useMutation({
    mutationFn: (passwordData: ChangePasswordRequest) => apiChangePassword(passwordData),
    onSuccess: () => {
      toast.push(
        <Notification title="Password Changed" type="success" duration={7000} closable>
          Your password has been changed successfully.
        </Notification>,
        { placement: 'top-center' },
      )
    },
    onError: (error) => {
      console.error('Error changing password:', error)
      toast.push(
        <Notification title="Password Change Failed" type="danger" duration={7000} closable>
          There was an error changing your password. Please check your current password and try again.
        </Notification>,
        { placement: 'bottom-center' },
      )
    },
  })
}