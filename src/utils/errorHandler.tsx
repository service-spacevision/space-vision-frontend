import { Notification, toast } from '@/components/ui'

interface ApiError {
  response?: {
    data?: {
      message?: string
    }
  }
}

/**
 * Extracts error message from API error response
 * @param error - The error object from API call
 * @param fallbackMessage - Default message if no specific error message is found
 * @returns The error message to display
 */
export const getErrorMessage = (error: unknown, fallbackMessage: string = 'An error occurred'): string => {
  const apiError = error as ApiError
  return apiError?.response?.data?.message || fallbackMessage
}

/**
 * Shows error toast notification with extracted error message
 * @param error - The error object from API call
 * @param fallbackMessage - Default message if no specific error message is found
 * @param title - Toast title (default: "Error")
 */
export const showErrorToast = (
  error: unknown, 
  fallbackMessage: string = 'An error occurred',
  title: string = 'Error'
): void => {
  const errorMessage = getErrorMessage(error, fallbackMessage)
  
  toast.push(
    <Notification title={title} type="danger" duration={7000} closable>
      {errorMessage}
    </Notification>,
    { placement: 'top-end' }
  )
}

/**
 * Shows success toast notification
 * @param message - Success message to display
 * @param title - Toast title (default: "Success")
 */
export const showSuccessToast = (
  message: string,
  title: string = 'Success'
): void => {
  toast.push(
    <Notification title={title} type="success" duration={7000} closable>
      {message}
    </Notification>,
    { placement: 'top-end' }
  )
}