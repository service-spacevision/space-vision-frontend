import { DASHBOARDS_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_ITEM,
    NAV_ITEM_TYPE_COLLAPSE,
} from '@/constants/navigation.constant'
import { ADMIN, USER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const dashboardsNavigationConfig: NavigationTree[] = [
    {
        key: 'dashboard',
        path: '',
        title: 'Dashboard',
        translateKey: 'nav.dashboard.dashboard',
        icon: 'dashboard',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [ADMIN, USER],
        meta: {
            horizontalMenu: {
                layout: 'default',
            },
        },
        subMenu: [
            // {
            //     key: 'dashboard.ecommerce',
            //     path: `${DASHBOARDS_PREFIX_PATH}/ecommerce`,
            //     title: 'Ecommerce',
            //     translateKey: 'nav.dashboard.ecommerce',
            //     icon: 'dashboardEcommerce',
            //     type: NAV_ITEM_TYPE_ITEM,
            //     authority: [ADMIN, USER],
            //     subMenu: [],
            // },
            // {
            //     key: 'dashboard.project',
            //     path: `${DASHBOARDS_PREFIX_PATH}/project`,
            //     title: 'Project',
            //     translateKey: 'nav.dashboard.project',
            //     icon: 'dashboardProject',
            //     type: NAV_ITEM_TYPE_ITEM,
            //     authority: [ADMIN, USER],
            //     subMenu: [],
            // },
            // {
            //     key: 'dashboard.marketing',
            //     path: `${DASHBOARDS_PREFIX_PATH}/marketing`,
            //     title: 'Marketing',
            //     translateKey: 'nav.dashboard.marketing',
            //     icon: 'dashboardMarketing',
            //     type: NAV_ITEM_TYPE_ITEM,
            //     authority: [ADMIN, USER],
            //     subMenu: [],
            // },
            {
                key: 'dashboard.analytic',
                path: `${DASHBOARDS_PREFIX_PATH}/analytic`,
                title: 'Analytic',
                translateKey: 'nav.dashboard.analytic',
                icon: 'dashboardAnalytic',
                type: NAV_ITEM_TYPE_ITEM,
                authority: [ADMIN, USER],
                subMenu: [],
            },
            {
                key: 'dashboard.quickAccess',
                path: '',
                title: 'Quick Access',
                translateKey: 'nav.dashboard.quickAccess',
                icon: 'dashboardQuickAccess',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.dashboard.quickAccessDesc',
                        label: 'Quick access to AI features',
                    },
                },
                subMenu: [
                    {
                        key: 'dashboards.quickAccess.vesselStatus',
                        path: `${DASHBOARDS_PREFIX_PATH}/quick-access/vessel-status`,
                        title: 'Vessel Status',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.vesselStatus',
                        icon: 'vesselStatus',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.dashboard.quickAccess.vesselStatusDesc',
                                label: 'Vessel status monitoring',
                            },
                        },
                        subMenu: [],
                    },
                    // {
                    //     key: 'dashboards.quickAccess.pinGenerator',
                    //     path: `${DASHBOARDS_PREFIX_PATH}/quick-access/pin-generator`,
                    //     title: 'Pin Generator',
                    //     translateKey: 'nav.dashboard.dashboardQuickAccess.pinGenerator',
                    //     icon: 'pinGenerator',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.dashboard.quickAccess.pinGeneratorDesc',
                    //             label: 'Generate pins for your dashboard',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    // {
                    //     key: 'dashboards.quickAccess.emailSender',
                    //     path: `${DASHBOARDS_PREFIX_PATH}/quick-access/email-sender`,
                    //     title: 'Email Sender',
                    //     translateKey: 'nav.dashboard.dashboardQuickAccess.emailSender',
                    //     icon: 'emailSender',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.dashboard.quickAccess.emailSenderDesc',
                    //             label: 'Send emails from your dashboard',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    // {
                    //     key: 'dashboards.quickAccess.firewall',
                    //     path: `${DASHBOARDS_PREFIX_PATH}/quick-access/firewall`,
                    //     title: 'Firewall',
                    //     translateKey: 'nav.dashboard.dashboardQuickAccess.firewall',
                    //     icon: 'firewall',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.dashboard.quickAccess.firewallDesc',
                    //             label: 'Manage firewall settings',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    // {
                    //     key: 'dashboards.quickAccess.telephony',
                    //     path: `${DASHBOARDS_PREFIX_PATH}/quick-access/telephony`,
                    //     title: 'Telephony',
                    //     translateKey: 'nav.dashboard.dashboardQuickAccess.telephony',
                    //     icon: 'telephony',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.dashboard.quickAccess.telephonyDesc',
                    //             label: 'Manage telephony settings',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    // {
                    //     key: 'dashboards.quickAccess.hotspot',
                    //     path: `${DASHBOARDS_PREFIX_PATH}/quick-access/hotspot`,
                    //     title: 'Hotspot',
                    //     translateKey: 'nav.dashboard.dashboardQuickAccess.hotspot',
                    //     icon: 'hotspot',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.dashboard.quickAccess.hotspotDesc',
                    //             label: 'Manage hotspot settings',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    {
                        key: 'dashboards.quickAccess.userOverview',
                        path: `${DASHBOARDS_PREFIX_PATH}/quick-access/user-overview`,
                        title: 'User Overview',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.userOverview',
                        icon: 'userOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.dashboard.quickAccess.userOverviewDesc',
                                label: 'Access user overview settings',
                            },
                        },
                        subMenu: [],
                    }
                ],
            },
        ],
    },
]

export default dashboardsNavigationConfig
