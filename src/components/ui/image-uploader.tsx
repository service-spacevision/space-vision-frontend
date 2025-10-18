'use client'

import React, { useState, useRef, ChangeEvent } from 'react'
// import Input from '@/components/ui/Input' // Removed as URL input is no longer needed
import { HiOutlineX } from 'react-icons/hi' // Removed unused icons
import { HiOutlinePhoto } from 'react-icons/hi2'
import Image from 'next/image'
import { fileToBase64, validateImageFile } from '@/utils/file-utils'

interface ImageUploaderProps {
  value?: string
  onChange: (value: string) => void
  onError?: (errorMessage: string) => void
  disabled?: boolean
  className?: string
  maxSizeMB?: number
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
  value = '',
  onChange,
  onError,
  disabled = false,
  className = '',
  maxSizeMB = 2
}) => {
  // const isBase64Image = value?.startsWith('data:image/')
  // const [mode, setMode] = useState<'url' | 'file'>(isBase64Image || !value ? 'file' : 'url')
  const [error, setError] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // URL mode removed - only file upload option is available now
  // These functions were used for URL mode which is now removed
  /*
  const switchToUrlMode = () => {
    setMode('url')
    // Clear any file-based preview
    if (value?.startsWith('data:')) {
      onChange('')
    }
  }

  const switchToFileMode = () => {
    setMode('file')
    // If there was a URL, clear it
    if (value && !value.startsWith('data:')) {
      onChange('')
    }
  }

  // Handle URL input change
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
    setError('')
  }
  */

  // Handle file selection
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    
    if (!file) {
      return
    }

    // Validate the file
    const validation = validateImageFile(file, maxSizeMB)
    if (!validation.isValid) {
      setError(validation.errorMessage)
      if (onError) onError(validation.errorMessage)
      return
    }

    setError('')
    
    try {
      // Convert to base64
      const base64 = await fileToBase64(file)
      onChange(base64)
    } catch (err) {
      console.error('Error converting file to base64:', err)
      setError('Failed to process image')
      if (onError) onError('Failed to process image')
    }
  }

  // Clear the selected file
  const handleClearFile = () => {
    onChange('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Toggle buttons and URL input field removed - only file upload is available now */}
      
      {/* File upload UI */}
      <div className="space-y-2">
        {!value && (
            <div
              className={`border-2 border-dashed ${
                error ? 'border-red-400' : 'border-gray-300 dark:border-gray-600'
              } rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors`}
              onClick={() => !disabled && fileInputRef.current?.click()}
            >
              <HiOutlinePhoto className="w-12 h-12 text-gray-400 mb-2" />
              <div className="text-sm text-gray-700 dark:text-gray-300 font-medium mb-1">
                Click to upload logo image
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                PNG, JPG, or GIF (max {maxSizeMB}MB)
              </p>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                disabled={disabled}
              />
            </div>
          )}

          {/* Image preview */}
          {value && (
            <div className="relative rounded-xl overflow-hidden border border-gray-300 dark:border-gray-600 p-2">
              <div className="relative w-full aspect-square overflow-hidden rounded-lg">
                <Image
                  src={value}
                  alt="Logo preview"
                  fill
                  className="object-contain"
                />
              </div>
              {!disabled && (
                <button
                  type="button"
                  onClick={handleClearFile}
                  className="absolute top-4 right-4 bg-gray-800/70 text-white rounded-full p-2 hover:bg-red-600/70 transition-colors"
                >
                  <HiOutlineX className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>
      

      {/* Error message */}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default ImageUploader