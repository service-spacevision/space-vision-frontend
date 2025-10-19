'use client'

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FaLock } from 'react-icons/fa'

interface AccessDeniedProps {
  permission?: string
  message?: string
  showHomeLink?: boolean
  showBackLink?: boolean
}

const AccessDenied: React.FC<AccessDeniedProps> = ({
  permission,
  message = 'You do not have permission to access this page',
  showHomeLink = true,
  showBackLink = true,
}) => {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] p-6 text-center">
      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-full mb-4">
        <FaLock className="h-12 w-12 text-red-500" aria-hidden="true" />
      </div>
      
      <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
      
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        {message}
        {permission && (
          <span className="block mt-2 text-sm">
            Required permission: <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded">{permission}</code>
          </span>
        )}
      </p>
      
      <div className="space-x-4">
        {showBackLink && (
          <button
            onClick={() => router.back()}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm font-medium"
          >
            Go Back
          </button>
        )}
        
        {showHomeLink && (
          <Link 
            href="/"
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
          >
            Go to Home
          </Link>
        )}
      </div>
    </div>
  )
}

export default AccessDenied