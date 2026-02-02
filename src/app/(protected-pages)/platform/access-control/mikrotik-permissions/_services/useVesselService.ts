import { Vessel, VesselResponse, UpdateVesselPermissionPayload } from '../types'
import ApiService from '@/services/ApiService'

class VesselService {
    async getVessels(roleId: string): Promise<Vessel[]> {
        const response = await ApiService.fetchDataWithAxios<VesselResponse>({
            url: `/api/group-access/mikrotik`,
            method: 'get',
            params: { 
                role: roleId,
                all: true 
            },
        })
        return response.data
    }

    async updateVesselPermissions(roleId: string, data: UpdateVesselPermissionPayload) {
        return ApiService.fetchDataWithAxios({
            url: `/api/group-access/mikrotik?role=${roleId}`,
            method: 'put',
            data,
        })
    }
}

const useVesselService = () => {
    const vesselService = new VesselService()
    return vesselService
}

export default useVesselService