import ApiService from '@/services/ApiService'
import type { 
    GetUserRolesResponse, 
    GetGroupAccessResponse, 
    UpdateGroupAccessRequest,
    UpdateGroupAccessResponse 
} from '../types'

const BASE_URL = '/api/user-roles'
const GROUP_ACCESS_URL = '/api/group-access'

export const apiGetUserRoles = async (): Promise<GetUserRolesResponse> => {
    try {
        const response = await ApiService.fetchDataWithAxios<GetUserRolesResponse>({
            url: BASE_URL,
            method: 'GET',
            params: { all: true },
        })
        return response
    } catch (error) {
        console.error('Error fetching user roles:', error)
        throw error
    }
}

export const apiGetGroupAccess = async (roleId: number): Promise<GetGroupAccessResponse> => {
    try {
        const response = await ApiService.fetchDataWithAxios<GetGroupAccessResponse>({
            url: GROUP_ACCESS_URL,
            method: 'GET',
            params: { 
                role: roleId,
                all: true 
            },
        })
        return response
    } catch (error) {
        console.error('Error fetching group access:', error)
        throw error
    }
}

export const apiUpdateGroupAccess = async (
    roleId: number,
    data: UpdateGroupAccessRequest
): Promise<UpdateGroupAccessResponse> => {
    try {
        const response = await ApiService.fetchDataWithAxios<UpdateGroupAccessResponse, UpdateGroupAccessRequest>({
            url: `${GROUP_ACCESS_URL}?role=${roleId}`,
            method: 'PUT',
            data,
        })
        return response
    } catch (error) {
        console.error('Error updating group access:', error)
        throw error
    }
}