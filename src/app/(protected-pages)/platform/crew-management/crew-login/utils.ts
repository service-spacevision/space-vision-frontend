import { z } from 'zod'

export const crewLoginSchema = z.object({
    hotspotUsername: z
        .string()
        .min(1, 'Hotspot Username is required')
        .min(3, 'Username must be at least 3 characters')
        .max(50, 'Username cannot exceed 50 characters')
        .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, hyphens, and underscores')
})

export const validateCrewLogin = (data: { hotspotUsername: string }) => {
    try {
        crewLoginSchema.parse(data)
        return { isValid: true, errors: {} }
    } catch (error) {
        if (error instanceof z.ZodError) {
            const errors = error.errors.reduce((acc, err) => {
                acc[err.path[0] as string] = err.message
                return acc
            }, {} as Record<string, string>)
            return { isValid: false, errors }
        }
        return { isValid: false, errors: { general: 'Validation failed' } }
    }
}

export const formatUsername = (username: string): string => {
    return username.trim().toLowerCase()
}
