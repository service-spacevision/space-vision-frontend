import ApiService from '@/services/ApiService'

export interface Organization {
  id: number
  name: string
  description: string
  logo: string
  subscription_id: number | null
  parent_org_name: string | null
  permittedVesselGroups: number[]
  createdAt: string
  updatedAt: string
}

export interface OrganizationsResponse {
  success: boolean
  data: Organization[]
  pagination: {
    total: number
    page: number
    pageSize: number
  }
}

export const apiGetOrganizations = async (): Promise<OrganizationsResponse> => {
  const response = await ApiService.fetchDataWithAxios<OrganizationsResponse>({
    url: '/api/organizations/',
    method: 'GET',
  })
  return response
}