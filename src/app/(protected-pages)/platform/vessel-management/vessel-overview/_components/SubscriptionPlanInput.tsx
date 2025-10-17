'use client'

import React, { useState, useEffect } from 'react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'

type UnitOption = {
  value: string
  label: string
}

const STORAGE_UNITS: UnitOption[] = [
  { value: 'GB', label: 'GB' },
  { value: 'TB', label: 'TB' },
  { value: 'MB', label: 'MB' }
]

interface SubscriptionPlanInputProps {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  invalid?: boolean
  errorMessage?: string
}

export default function SubscriptionPlanInput({
  value,
  onChange,
  disabled = false,
  invalid = false,
  errorMessage
}: SubscriptionPlanInputProps) {
  // Parse initial value to extract number and unit
  const [amount, setAmount] = useState<string>('')
  const [unit, setUnit] = useState<UnitOption>(STORAGE_UNITS[0])

    // Parse the incoming value when it changes
  useEffect(() => {
    if (!value) {
      setAmount('')
      setUnit(STORAGE_UNITS[0])
      return
    }

    // Extract number and unit from string like "500GB", "1 TB", or any format with optional space
    const match = value.match(/^([\d.]+)\s*([A-Za-z]+)$/i)
    if (match) {
      const [, extractedAmount, extractedUnit] = match
      setAmount(extractedAmount)
      
      // Find matching unit or default to GB
      const foundUnit = STORAGE_UNITS.find(u => 
        u.value.toLowerCase() === extractedUnit.toLowerCase())
      
      setUnit(foundUnit || STORAGE_UNITS[0])
    } else {
      // Check if it's just a number without a unit
      const numberMatch = value.match(/^[\d.]+$/)
      if (numberMatch) {
        setAmount(value)
        // Keep the current unit
      } else {
        // If format doesn't match, just use the value as the amount and default unit
        setAmount(value)
        setUnit(STORAGE_UNITS[0])
      }
    }
  }, [value])  // Update the combined value when either amount or unit changes
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newAmount = e.target.value
    setAmount(newAmount)
    
    if (newAmount) {
      onChange(`${newAmount} ${unit.value}`)
    } else {
      onChange('')
    }
  }

  const handleUnitChange = (option: UnitOption | null) => {
    if (option) {
      setUnit(option)
      
      if (amount) {
        onChange(`${amount} ${option.value}`)
      }
    }
  }

  return (
    <div className="flex space-x-2">
      <div className="flex-grow">
        <Input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={handleAmountChange}
          disabled={disabled}
          invalid={invalid}
          min="0"
          step="0.01"
        />
      </div>
      <div className="w-24">
        <Select<UnitOption>
          options={STORAGE_UNITS}
          value={[unit]}
          onChange={(option) => handleUnitChange(option)}
          isDisabled={disabled}
        />
      </div>
      {invalid && errorMessage && (
        <p className="text-red-500 text-xs mt-1">{errorMessage}</p>
      )}
    </div>
  )
}