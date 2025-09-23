'use client'

import { useState } from 'react'
import ConfirmationDialog from '@/components/shared/ConfirmationDialog'

interface UseDeleteConfirmationOptions {
    title?: string
    message?: string
    confirmText?: string
    cancelText?: string
    onSuccess?: () => void
    onError?: (error: any) => void
}

interface DeleteConfirmationState {
    isOpen: boolean
    isLoading: boolean
    data: any
}

export function useDeleteConfirmation<T = any>(
    deleteMutation: any,
    options: UseDeleteConfirmationOptions = {}
) {
    const {
        title = 'Delete Item',
        message = 'Are you sure you want to delete this item? This action cannot be undone.',
        confirmText = 'Delete',
        cancelText = 'Cancel',
        onSuccess,
        onError
    } = options

    const [state, setState] = useState<DeleteConfirmationState>({
        isOpen: false,
        isLoading: false,
        data: null
    })

    const showConfirmation = (data: T) => {
        setState({
            isOpen: true,
            isLoading: false,
            data
        })
    }

    const hideConfirmation = () => {
        setState({
            isOpen: false,
            isLoading: false,
            data: null
        })
    }

    const handleConfirm = async () => {
        if (!state.data) return

        setState(prev => ({ ...prev, isLoading: true }))

        try {
            await deleteMutation.mutateAsync(state.data.id || state.data)
            hideConfirmation()
            onSuccess?.()
        } catch (error) {
            setState(prev => ({ ...prev, isLoading: false }))
            onError?.(error)
        }
    }

    const ConfirmationComponent = () => (
        <ConfirmationDialog
            isOpen={state.isOpen}
            onClose={hideConfirmation}
            onConfirm={handleConfirm}
            title={title}
            message={message}
            confirmText={confirmText}
            cancelText={cancelText}
            type="danger"
            isLoading={state.isLoading}
        />
    )

    return {
        showConfirmation,
        hideConfirmation,
        ConfirmationComponent,
        isLoading: state.isLoading,
        isOpen: state.isOpen
    }
}

export default useDeleteConfirmation