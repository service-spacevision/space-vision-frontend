import type { SignInCredential, SignInResponse } from '@/@types/auth'

// Mock user data for testing
const mockUsers = [
    {
        id: '1',
        email: 'admin-01@ecme.com',
        password: '123Qwe',
        userName: 'Admin User',
        authority: ['admin', 'user'],
        avatar: '/img/avatars/thumb-1.jpg'
    },
    {
        id: '2',
        email: 'user@test.com',
        password: 'password',
        userName: 'Test User',
        authority: ['user'],
        avatar: '/img/avatars/thumb-2.jpg'
    }
]

export const mockSignIn = async (credentials: SignInCredential): Promise<SignInResponse> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = mockUsers.find(
        u => u.email === credentials.email && u.password === credentials.password
    )
    
    if (!user) {
        throw new Error('Invalid credentials')
    }
    
    return {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
            userId: user.id,
            userName: user.userName,
            authority: user.authority,
            avatar: user.avatar,
            email: user.email
        }
    }
}
