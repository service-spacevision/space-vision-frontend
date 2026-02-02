export interface MikroTikVesselFormData {
    vesselName: string
    routerIp: string
    apiPort: number
}

export interface FormErrors {
    vesselName?: string
    routerIp?: string
    apiPort?: string
}

export interface MikroTikVesselFormProps {
    onSubmit: (data: MikroTikVesselFormData) => void
    loading?: boolean
    initialData?: Partial<MikroTikVesselFormData>
}