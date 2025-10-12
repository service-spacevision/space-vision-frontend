export type AppConfig = {
    apiPrefix: string
    localApiPrefix: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    locale: string
    activeNavTranslation: boolean
}

const appConfig: AppConfig = {
    apiPrefix: '', // Empty, Next.js rewrites will handle /api prefix
    localApiPrefix: '', // Empty, Next.js rewrites will handle /api prefix
    authenticatedEntryPath: '/dashboards/quick-access/vessel-status',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'en',
    activeNavTranslation: true,
}

export default appConfig
