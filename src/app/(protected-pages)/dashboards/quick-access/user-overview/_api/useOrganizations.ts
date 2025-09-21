"use client"

import { useQuery } from '@tanstack/react-query'
import { apiGetOrganizations } from '../_services/organizationsService'

// Query Keys
export const organizationKeys = {
  all: ['organizations'] as const,
  lists: () => [...organizationKeys.all, 'list'] as const,
}

// Get Organizations Query
export const useOrganizations = (enabled = true) => {
  return useQuery({
    queryKey: organizationKeys.lists(),
    queryFn: () => apiGetOrganizations(),
    enabled,
    staleTime: 1000 * 60 * 15, // 15 minutes (organizations change less frequently)
    gcTime: 1000 * 60 * 30, // 30 minutes
  })
}