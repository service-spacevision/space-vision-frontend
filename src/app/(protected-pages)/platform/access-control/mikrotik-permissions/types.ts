export interface Vessel {
    id: number;
    vesselName: string;
    routerIp: string;
    apiPort: number;
    createdAt: string;
    updatedAt: string;
    isAllowed: number;
}

export interface VesselResponse {
    success: boolean;
    message: string;
    data: Vessel[];
    pagination: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}

export interface UpdateVesselPermissionPayload {
    vesselIds: number[];
}

export interface Role {
    id: number
    name: string
    displayName: string
    description: string
    isActive: boolean
    isSystem: boolean
    created_by: number | null
    organizationName: string | null
    forbiddenVesselGroups: number[] | null
    createdAt: string
    updatedAt: string
}
