export interface MikroTikVesselFormData {
    vesselName: string
    routerPublicIp: string
    apiPort: string
}

export interface FormErrors {
    vesselName?: string
    routerPublicIp?: string
    apiPort?: string
}

export interface MikroTikVesselFormProps {
    onSubmit: (data: MikroTikVesselFormData) => void
    loading?: boolean
    initialData?: Partial<MikroTikVesselFormData>
}