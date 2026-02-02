import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import useVesselService from '../_services/useVesselService'
import { UpdateVesselPermissionPayload } from '../types'
import { showErrorToast, showSuccessToast } from '@/utils/errorHandler'

export const useVessels = (roleId?: string) => {
    const vesselService = useVesselService()

    return useQuery({
        queryKey: ['vessels', roleId],
        queryFn: () => vesselService.getVessels(roleId!),
        enabled: !!roleId,
    })
}

export const useUpdateVesselPermissions = (roleId?: string) => {
    const queryClient = useQueryClient()
    const vesselService = useVesselService()

    return useMutation({
        mutationFn: (data: UpdateVesselPermissionPayload) =>
            vesselService.updateVesselPermissions(roleId!, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['vessels', roleId] })
            showSuccessToast('The user has been updated successfully.', 'User Updated')
        },
        onError: (error) => {
            console.error('Error updating vessel permissions:', error.message)
            showErrorToast('Failed to update user permissions.', 'Update Failed')
        }
    })
}