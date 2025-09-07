'use client'

import { useState, useEffect } from 'react'
import Input from '@/components/ui/Input'
import { TbSearch } from 'react-icons/tb'

interface TelephonySearchProps {
    value: string
    onChange: (value: string) => void
    placeholder?: string
    debounce?: number
}

const TelephonySearch = ({ 
    value: initialValue, 
    onChange, 
    placeholder = "Search by number or description...",
    debounce = 300 
}: TelephonySearchProps) => {
    const [value, setValue] = useState(initialValue)

    useEffect(() => {
        setValue(initialValue)
    }, [initialValue])

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value)
        }, debounce)

        return () => clearTimeout(timeout)
    }, [value, debounce, onChange])

    return (
        <div className="relative">
            <Input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                prefix={<TbSearch className="text-gray-400" />}
                className="pl-10"
            />
        </div>
    )
}

export default TelephonySearch
