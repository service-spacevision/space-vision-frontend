import AuthProvider from '@/components/auth/AuthProvider'
import PermissionInitializer from '@/components/auth/PermissionInitializer'
import ThemeProvider from '@/components/template/Theme/ThemeProvider'
import pageMetaConfig from '@/configs/page-meta.config'
import LocaleProvider from '@/components/template/LocaleProvider'
import NavigationProvider from '@/components/template/Navigation/NavigationProvider'
import QueryProvider from '@/providers/QueryProvider'
import { getNavigation } from '@/server/actions/navigation/getNavigation'
import { getTheme } from '@/server/actions/theme'
import { getLocale, getMessages } from 'next-intl/server'
import type { ReactNode } from 'react'
import NextTopLoader from 'nextjs-toploader';
import '@/assets/styles/app.css'

export const metadata = {
    ...pageMetaConfig,
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: ReactNode
}>) {
    const locale = await getLocale()

    const messages = await getMessages()

    const navigationTree = await getNavigation()

    const theme = await getTheme()

    return (
        <html
            className={theme.mode === 'dark' ? 'dark' : 'light'}
            lang={locale}
            dir={theme.direction}
            suppressHydrationWarning
        >
            <body suppressHydrationWarning>
                <QueryProvider>
                    <AuthProvider>
                        <LocaleProvider locale={locale} messages={messages}>
                            <ThemeProvider locale={locale} theme={theme}>
                                <NavigationProvider navigationTree={navigationTree}>
                                    <NextTopLoader
                                        color="#2563eb"
                                        height={5}
                                        crawlSpeed={200}
                                        easing="ease"
                                        speed={500}
                                    />
                                    {/* This component ensures permissions are validated on app initialization */}
                                    <PermissionInitializer />
                                    {children}
                                </NavigationProvider>
                            </ThemeProvider>
                        </LocaleProvider>
                    </AuthProvider>
                </QueryProvider>
            </body>
        </html>
    )
}
