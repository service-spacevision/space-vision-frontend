import { NextRequest, NextResponse } from 'next/server'
import {
    authRoutes as _authRoutes,
    publicRoutes as _publicRoutes,
} from '@/configs/routes.config'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import appConfig from '@/configs/app.config'

const publicRoutes = Object.entries(_publicRoutes).map(([key]) => key)
const authRoutes = Object.entries(_authRoutes).map(([key]) => key)

export default function middleware(request: NextRequest) {
    const { nextUrl } = request
    
    // Bypass middleware for standalone routes (like crew-login)
    if (nextUrl.pathname.startsWith('/crew-login')) {
        return NextResponse.next()
    }
    
    // Get token from cookies or localStorage (Note: localStorage not available in middleware)
    // You can use cookies to store authentication state
    const token = request.cookies.get('auth-token')?.value
    const isSignedIn = !!token

    const isPublicRoute = publicRoutes.includes(nextUrl.pathname)
    const isAuthRoute = authRoutes.includes(nextUrl.pathname)
    const isMfaVerifyRoute = nextUrl.pathname === '/mfa-verify'

    if (isAuthRoute) {
        // Allow access to MFA verify route even if signed in (for MFA pending state)
        if (isMfaVerifyRoute) {
            return NextResponse.next()
        }
        
        if (isSignedIn) {
            /** Redirect to authenticated entry path if signed in & path is auth route */
            return NextResponse.redirect(
                new URL(appConfig.authenticatedEntryPath, nextUrl),
            )
        }
        return NextResponse.next()
    }

    /** Redirect to sign-in if not authenticated and trying to access protected route */
    if (!isSignedIn && !isPublicRoute) {
        let callbackUrl = nextUrl.pathname
        if (nextUrl.search) {
            callbackUrl += nextUrl.search
        }

        return NextResponse.redirect(
            new URL(
                `${appConfig.unAuthenticatedEntryPath}?${REDIRECT_URL_KEY}=${callbackUrl}`,
                nextUrl,
            ),
        )
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
