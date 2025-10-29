import { useQuery } from '@tanstack/react-query'
import useRoleService from '../_services/useRoleService'

export const useRoles = () => {
    const roleService = useRoleService()

    return useQuery({
        queryKey: ['roles'],
        queryFn: () => roleService.getRoles(),
    })
}
