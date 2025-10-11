import { EditRoleForm } from '../../_components'

interface EditRolePageProps {
    params: Promise<{
        id: string
    }>
}

export default async function EditRolePage({ params }: EditRolePageProps) {
    const { id } = await params
    return <EditRoleForm roleId={Number(id)} />
}