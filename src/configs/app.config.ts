export type AppConfig = {
    apiPrefix: string
    localApiPrefix: string
    authenticatedEntryPath: string
    unAuthenticatedEntryPath: string
    locale: string
    activeNavTranslation: boolean
}

const appConfig: AppConfig = {
    apiPrefix: '',
    localApiPrefix: '/api', // For local Next.js API routes (notifications, search, etc.)
    authenticatedEntryPath: '/dashboards/analytic',
    unAuthenticatedEntryPath: '/sign-in',
    locale: 'en',
    activeNavTranslation: true,
}

export default appConfig
