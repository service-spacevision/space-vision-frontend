import type { ReactNode } from 'react'

// Minimal layout without any sidebar or navigation
export default function StandaloneLayout({
    children,
}: {
    children: ReactNode
}) {
    return <>{children}</>
}
