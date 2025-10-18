import type { Routes } from '@/@types/routes'

const publicPagesRoute: Routes = {
    '/privacy-policy': {
        key: 'privacyPolicy',
        authority: [],
        meta: {
            pageBackgroundType: 'plain',
            pageContainerType: 'contained',
        },
    },
    '/terms-conditions': {
        key: 'termsConditions',
        authority: [],
        meta: {
            pageBackgroundType: 'plain',
            pageContainerType: 'contained',
        },
    },
}

export default publicPagesRoute