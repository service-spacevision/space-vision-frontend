import { useState, useMemo } from 'react'
import Button from '@/components/ui/Button'
import DataTable from '@/components/shared/DataTable'
import { useCustomers } from '@/hooks/api'
import type { ColumnDef, OnSortParam } from '@/components/shared/DataTable'

type Customer = {
    id: string
    name: string
    email: string
}

const Basic = () => {
    const [tableData, setTableData] = useState<{
        pageIndex: number
        pageSize: number
        order: '' | 'asc' | 'desc'
        key: string | number
        query: string
    }>({
        pageIndex: 1,
        pageSize: 10,
        query: '',
        order: '',
        key: '',
    })

    // Using TanStack Query hook - automatically handles loading, error states, and caching
    const { data: response, isLoading } = useCustomers<{
        list: Customer[]
        total: number
    }>(tableData)

    const data = response?.list || []
    const total = response?.total || 0

    const columns: ColumnDef<Customer>[] = useMemo(() => {
        return [
            {
                header: 'Name',
                accessorKey: 'name',
            },
            {
                header: 'Email',
                accessorKey: 'email',
            },
            {
                header: '',
                id: 'action',
                cell: (props) => (
                    <Button
                        size="xs"
                        onClick={() => console.log('Action clicked', props)}
                    >
                        Action
                    </Button>
                ),
            },
        ]
    }, [])

    const handlePaginationChange = (pageIndex: number) => {
        setTableData((prevData) => ({ ...prevData, pageIndex }))
    }

    const handleSelectChange = (pageSize: number) => {
        setTableData((prevData) => ({ ...prevData, pageSize }))
    }

    const handleSort = ({ order, key }: OnSortParam) => {
        setTableData((prevData) => ({
            ...prevData,
            order,
            key,
        }))
    }

    return (
        <DataTable<Customer>
            columns={columns}
            data={data}
            loading={isLoading}
            pagingData={{
                total,
                pageIndex: tableData.pageIndex,
                pageSize: tableData.pageSize,
            }}
            onPaginationChange={handlePaginationChange}
            onSelectChange={handleSelectChange}
            onSort={handleSort}
        />
    )
}

export default Basic
