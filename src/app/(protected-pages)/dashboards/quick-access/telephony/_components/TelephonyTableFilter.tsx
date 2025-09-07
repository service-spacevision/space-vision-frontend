'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Button from '@/components/ui/Button'
import Drawer from '@/components/ui/Drawer'
import { Form } from '@/components/ui/Form'
import FormItem from '@/components/ui/Form/FormItem'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import DatePicker from '@/components/ui/DatePicker'
import { TbFilter, TbFilterOff } from 'react-icons/tb'
import { TelephonyFilters } from '../types'

interface FilterOption {
    value: string
    label: string
}

const statusOptions: FilterOption[] = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'blocked', label: 'Blocked' },
    { value: 'terminated', label: 'Terminated' },
]

const channelTypeOptions: FilterOption[] = [
    { value: 'all', label: 'All Channel Types' },
    { value: 'included', label: 'Has Included Channels' },
    { value: 'dedicated', label: 'Has Dedicated Channels' },
    { value: 'none', label: 'No Channels' },
]

const validationSchema = z.object({
    search: z.string(),
    status: z.enum(['all', 'active', 'blocked', 'terminated']),
    dateRange: z.tuple([z.date().nullable(), z.date().nullable()]),
    channelType: z.enum(['all', 'included', 'dedicated', 'none']),
})

type FormSchema = z.infer<typeof validationSchema>

interface TelephonyTableFilterProps {
    filters: TelephonyFilters
    onFiltersChange: (filters: TelephonyFilters) => void
    onReset: () => void
}

const TelephonyTableFilter = ({
    filters,
    onFiltersChange,
    onReset,
}: TelephonyTableFilterProps) => {
    const [filterIsOpen, setFilterIsOpen] = useState(false)

    const { handleSubmit, control, reset } = useForm<FormSchema>({
        defaultValues: {
            search: filters.search,
            status: filters.status,
            dateRange: filters.dateRange,
            channelType: filters.channelType,
        },
        resolver: zodResolver(validationSchema),
    })

    const onSubmit = (values: FormSchema) => {
        onFiltersChange({
            search: values.search,
            status: values.status,
            dateRange: values.dateRange,
            channelType: values.channelType,
        })
        setFilterIsOpen(false)
    }

    const handleReset = () => {
        reset({
            search: '',
            status: 'all',
            dateRange: [null, null],
            channelType: 'all',
        })
        onReset()
        setFilterIsOpen(false)
    }

    const hasActiveFilters = 
        filters.search !== '' || 
        filters.status !== 'all' || 
        filters.dateRange[0] !== null || 
        filters.dateRange[1] !== null ||
        filters.channelType !== 'all'

    return (
        <>
            <div className="flex gap-2">
                <Button 
                    icon={<TbFilter />} 
                    onClick={() => setFilterIsOpen(true)}
                    variant={hasActiveFilters ? 'solid' : 'default'}
                >
                    Filter
                </Button>
                {hasActiveFilters && (
                    <Button 
                        icon={<TbFilterOff />} 
                        onClick={handleReset}
                        variant="plain"
                    >
                        Clear
                    </Button>
                )}
            </div>
            
            <Drawer
                title="Filter Telephony DIDs"
                isOpen={filterIsOpen}
                onClose={() => setFilterIsOpen(false)}
                onRequestClose={() => setFilterIsOpen(false)}
            >
                <Form
                    className="h-full"
                    containerClassName="flex flex-col justify-between h-full"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div className="space-y-6">
                        <FormItem label="Search">
                            <Controller
                                name="search"
                                control={control}
                                render={({ field }) => (
                                    <Input
                                        type="text"
                                        autoComplete="off"
                                        placeholder="Search by number or description..."
                                        {...field}
                                    />
                                )}
                            />
                        </FormItem>

                        <FormItem label="Status">
                            <Controller
                                name="status"
                                control={control}
                                render={({ field }) => (
                                    <Select<FilterOption>
                                        instanceId="status"
                                        options={statusOptions}
                                        value={statusOptions.find(option => option.value === field.value)}
                                        onChange={(option) => field.onChange(option?.value)}
                                        placeholder="Select status..."
                                    />
                                )}
                            />
                        </FormItem>

                        <FormItem label="Channel Type">
                            <Controller
                                name="channelType"
                                control={control}
                                render={({ field }) => (
                                    <Select<FilterOption>
                                        instanceId="channelType"
                                        options={channelTypeOptions}
                                        value={channelTypeOptions.find(option => option.value === field.value)}
                                        onChange={(option) => field.onChange(option?.value)}
                                        placeholder="Select channel type..."
                                    />
                                )}
                            />
                        </FormItem>

                        <FormItem label="Created Date Range">
                            <Controller
                                name="dateRange"
                                control={control}
                                render={({ field }) => (
                                    <DatePicker.DatePickerRange
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                        </FormItem>
                    </div>

                    <div className="flex justify-end items-center gap-2 mt-6">
                        <Button 
                            type="button" 
                            onClick={handleReset}
                            variant="plain"
                        >
                            Reset
                        </Button>
                        <Button 
                            type="submit" 
                            variant="solid"
                        >
                            Apply Filters
                        </Button>
                    </div>
                </Form>
            </Drawer>
        </>
    )
}

export default TelephonyTableFilter
