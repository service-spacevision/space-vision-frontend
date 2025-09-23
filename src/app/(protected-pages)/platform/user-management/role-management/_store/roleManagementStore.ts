import { create } from 'zustand'
import { RoleFormData } from '../types'

interface RoleManagementState {
    // Form data
    formData: RoleFormData
    selectedPermissions: number[]
    selectedVesselGroups: number[]
    
    // UI state
    isLoading: boolean
    error: string | null
    showPermissionDialog: boolean
    showVesselGroupDialog: boolean
    
    // Actions
    setFormData: (data: Partial<RoleFormData>) => void
    setSelectedPermissions: (permissions: number[]) => void
    setSelectedVesselGroups: (vesselGroups: number[]) => void
    addPermission: (permissionId: number) => void
    removePermission: (permissionId: number) => void
    addVesselGroup: (vesselGroupId: number) => void
    removeVesselGroup: (vesselGroupId: number) => void
    setLoading: (loading: boolean) => void
    setError: (error: string | null) => void
    setShowPermissionDialog: (show: boolean) => void
    setShowVesselGroupDialog: (show: boolean) => void
    resetForm: () => void
}

const initialFormData: RoleFormData = {
    name: '',
    displayName: '',
    description: '',
    organizationId: '',
}

export const useRoleManagementStore = create<RoleManagementState>((set) => ({
    // Initial state
    formData: initialFormData,
    selectedPermissions: [],
    selectedVesselGroups: [],
    isLoading: false,
    error: null,
    showPermissionDialog: false,
    showVesselGroupDialog: false,
    
    // Actions
    setFormData: (data) => 
        set((state) => ({
            formData: { ...state.formData, ...data }
        })),
    
    setSelectedPermissions: (permissions) => 
        set({ selectedPermissions: permissions }),
    
    setSelectedVesselGroups: (vesselGroups) => 
        set({ selectedVesselGroups: vesselGroups }),
    
    addPermission: (permissionId) => 
        set((state) => ({
            selectedPermissions: state.selectedPermissions.includes(permissionId)
                ? state.selectedPermissions
                : [...state.selectedPermissions, permissionId]
        })),
    
    removePermission: (permissionId) => 
        set((state) => ({
            selectedPermissions: state.selectedPermissions.filter(id => id !== permissionId)
        })),
    
    addVesselGroup: (vesselGroupId) => 
        set((state) => ({
            selectedVesselGroups: state.selectedVesselGroups.includes(vesselGroupId)
                ? state.selectedVesselGroups
                : [...state.selectedVesselGroups, vesselGroupId]
        })),
    
    removeVesselGroup: (vesselGroupId) => 
        set((state) => ({
            selectedVesselGroups: state.selectedVesselGroups.filter(id => id !== vesselGroupId)
        })),
    
    setLoading: (loading) => set({ isLoading: loading }),
    
    setError: (error) => set({ error }),
    
    setShowPermissionDialog: (show) => set({ showPermissionDialog: show }),
    
    setShowVesselGroupDialog: (show) => set({ showVesselGroupDialog: show }),
    
    resetForm: () => set({
        formData: initialFormData,
        selectedPermissions: [],
        selectedVesselGroups: [],
        error: null,
        showPermissionDialog: false,
        showVesselGroupDialog: false,
        isLoading: false,
    }),
}))