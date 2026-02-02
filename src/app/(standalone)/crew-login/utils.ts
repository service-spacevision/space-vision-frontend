import { z } from 'zod'

export const crewLoginSchema = z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
})

export const validateCrewLogin = (data: { username: string; password: string }) => {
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
