"use client"

import { useQuery, useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query'

import type { 
    MikroTikStatusParams,
    MikroTikVesselsParams 
} from '@/app/(protected-pages)/platform/smartbox-management/smartbox-status/types'
import { AddMikrotikVesselRequest, apiAddMikrotikVessel, apiDeleteMikrotikVessel, apiGetMikrotikStatus, apiGetMikrotikVessels, apiUpdateMikrotikVessel, UpdateMikrotikVesselRequest } from '../_services/MikrotikService'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'

// Query Keys
export const mikrotikKeys = {
    all: ['mikrotik'] as const,
    status: () => [...mikrotikKeys.all, 'status'] as const,
    statusList: (params: MikroTikStatusParams) => [...mikrotikKeys.status(), 'list', params] as const,
    vessels: () => [...mikrotikKeys.all, 'vessels'] as const,
    vesselsList: (params: MikroTikVesselsParams) => [...mikrotikKeys.vessels(), 'list', params] as const,
}

// Main MikroTik Status Query
export const useMikrotikStatus = (params: MikroTikStatusParams = {}, enabled = true) => {
    return useQuery({
        queryKey: mikrotikKeys.statusList(params),
        queryFn: () => apiGetMikrotikStatus(params),
        enabled,
        /**
         * staleTime : This means that the data will be considered fresh for 2 minutes
         * gcTime : This means that the data will be garbage collected after 5 minutes
         */
        staleTime: 1000 * 60 * 2, // 2 minutes (shorter for real-time status)
        gcTime: 1000 * 60 * 5, // 5 minutes
    })
}

// Infinite Query for Paginated Data
export const useMikrotikStatusInfinite = (params: Omit<MikroTikStatusParams, 'currentPage'> = {}) => {
    return useInfiniteQuery({
        queryKey: [...mikrotikKeys.status(), 'infinite', params],
        queryFn: ({ pageParam = 1 }) =>
            apiGetMikrotikStatus({ ...params, currentPage: pageParam }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            const { pagination } = lastPage
            const hasNextPage = pagination.currentPage < pagination.totalPages
            return hasNextPage ? pagination.currentPage + 1 : undefined
        },
        staleTime: 1000 * 60 * 2, // 2 minutes
        gcTime: 1000 * 60 * 5, // 5 minutes
    })
}

// MikroTik Vessels Query
export const useMikrotikVessels = (params: MikroTikVesselsParams = {}, enabled = true) => {
    return useQuery({
        queryKey: mikrotikKeys.vesselsList(params),
        queryFn: () => apiGetMikrotikVessels(params),
        enabled,
        /**
         * staleTime : This means that the data will be considered fresh for 5 minutes
         * gcTime : This means that the data will be garbage collected after 10 minutes
         */
        staleTime: 1000 * 60 * 5, // 5 minutes (vessels don't change frequently)
        gcTime: 1000 * 60 * 10, // 10 minutes
    })
}

// Vessel Management Mutations
export const useAddMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (vesselData: AddMikrotikVesselRequest) => apiAddMikrotikVessel(vesselData),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikKeys.vessels() 
            })
            showSuccessToast('The MikroTik vessel has been added successfully.', 'Vessel Added')
        },
        onError: (error) => {
            console.error('Error adding MikroTik vessel:', error)
            showErrorToast(error, 'There was an error adding the vessel.')
        },
    })
}

export const useUpdateMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ vesselId, data }: { vesselId: string; data: UpdateMikrotikVesselRequest }) => 
            apiUpdateMikrotikVessel(vesselId, data),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikKeys.vessels() 
            })
            showSuccessToast('The MikroTik vessel has been updated successfully.', 'Vessel Updated')
        },
        onError: (error) => {
            console.error('Error updating MikroTik vessel:', error)
            showErrorToast(error, 'There was an error updating the vessel.')
        },
    })
}

export const useDeleteMikrotikVessel = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: (vesselId: string) => apiDeleteMikrotikVessel(vesselId),
        onSuccess: () => {
            // Invalidate and refetch vessels list
            queryClient.invalidateQueries({ 
                queryKey: mikrotikKeys.vessels() 
            })
            showSuccessToast('The MikroTik vessel has been deleted successfully.', 'Vessel Deleted')
        },
        onError: (error) => {
            console.error('Error deleting MikroTik vessel:', error)
            showErrorToast(error, 'There was an error deleting the vessel.')
        },
    })
}