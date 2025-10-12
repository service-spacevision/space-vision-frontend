export type AppConfig = {
    apiPrefix: string
    localApiPrefix: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    locale: string
    activeNavTranslation: boolean
}

const appConfig: AppConfig = {
    apiPrefix: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://103.147.107.239:4001',
    localApiPrefix: '/api', // For local Next.js API routes (notifications, search, etc.)
    authenticatedEntryPath: '/dashboards/quick-access/vessel-status',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'en',
    activeNavTranslation: true,
}

export default appConfig
