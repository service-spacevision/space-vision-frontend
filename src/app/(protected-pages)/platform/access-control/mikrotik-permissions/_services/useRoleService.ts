import type { Role } from '../types'
import ApiService from '@/services/ApiService'

interface RoleResponse {
    success: boolean
    message: string
    data: Role[]
    pagination: {
        total: number
        page: number
        pageSize: number
    }
}

class RoleService {
    async getRoles(): Promise<Role[]> {
        const response = await ApiService.fetchDataWithAxios<RoleResponse>({
            url: '/api/user-roles?all=true',
            method: 'get',
            params: { all: true },
        })
        return response.data
    }
}

const useRoleService = () => {
    const roleService = new RoleService()
    return roleService
}

export default useRoleService
