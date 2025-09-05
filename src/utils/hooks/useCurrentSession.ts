import { useAuthStore } from '@/store/authStore'

interface Session {
    user: {
        id?: string | null
        name?: string | null
        email?: string | null
        image?: string | null
        authority?: string[]
    } | null
}

const useCurrentSession = () => {
    const { user, isAuthenticated } = useAuthStore()

    const session: Session | null = isAuthenticated && user ? {
        user: {
            id: user.userId,
            name: user.userName,
            email: user.email,
            image: user.avatar,
            authority: user.authority
        }
    } : null

    return { session }
}

export default useCurrentSession
