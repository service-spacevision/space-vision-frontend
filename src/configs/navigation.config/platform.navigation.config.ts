import { DASHBOARDS_PREFIX_PATH, PLATFORM_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
import { ADMIN, USER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const platformNavigationConfig: NavigationTree[] = [
    {
        key: 'platform',
        path: '',
        title: 'Platform',
        translateKey: 'nav.platformManagement',
        icon: 'platformManagement',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [ADMIN, USER],
        meta: {
            horizontalMenu: {
                layout: 'columns',
                columns: 4,
            },
        },
        subMenu: [
            {
                key: 'platform.userManagement',
                path: '',
                title: 'User Management',
                translateKey: 'nav.userManagement.userManagement',
                icon: 'userManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.userManagement.userManagement_desc',
                        label: 'User management',
                    },
                },
                subMenu: [
                    {
                        key: 'platform.userManagement.overview',
                        path: `${DASHBOARDS_PREFIX_PATH}/quick-access/user-overview`,
                        title: 'User Overview',
                        translateKey: 'nav.userManagement.userOverview',
                        icon: 'userOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.userManagement.userOverview_desc',
                                label: 'User overview and details',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'platform.userManagement.roleManagement',
                        path: `${PLATFORM_PREFIX_PATH}/user-management/role-management`,
                        title: 'Role Management',
                        translateKey: 'nav.userManagement.roleManagement',
                        icon: 'role_management',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.userManagement.roleManagement_desc',
                                label: 'User role management and permissions',
                            },
                        },
                        subMenu: [],
                    },
                ],
            },
            {
                key: 'platform.crewManagement',
                path: '',
                title: 'Crew Management',
                translateKey: 'nav.crewManagement.crewManagement',
                icon: 'crewManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.crewManagement.crewManagementDesc',
                        label: 'Crew management',
                    },
                },
                subMenu: [
                    {
                        key: 'platform.crewManagement.crewLogin',
                        path: `${PLATFORM_PREFIX_PATH}/crew-management/crew-login`,
                        title: 'Crew Login',
                        translateKey: 'nav.crewManagement.crewLogin',
                        icon: 'crewLogin',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.crewManagement.crewLoginDesc',
                                label: 'Crew login management',
                            },
                        },
                        subMenu: [],
                    },
             
                ],
            },
            {
                key: 'platform.vesselManagement',
                path: '',
                title: 'Vessel Management',
                translateKey: 'nav.vesselManagement.vesselManagement',
                icon: 'vesselManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.vesselManagement.vesselManagementDesc',
                        label: 'Manage and track vessels',
                    },
                },
                subMenu: [
                    {
                        key: 'platform.vesselManagement.vesselOverview',
                        path: `${PLATFORM_PREFIX_PATH}/vessel-management/vessel-overview`,
                        title: 'Vessel Overview',
                        translateKey: 'nav.vesselManagement.vesselOverview',
                        icon: 'vesselOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey:
                                    'nav.vesselManagement.vesselOverviewDesc',
                                label: 'Manage your vessel overview',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'platform.vesselManagement.groupOverview',
                        path: `${PLATFORM_PREFIX_PATH}/vessel-management/group-overview`,
                        title: 'Group Management',
                        translateKey: 'nav.vesselManagement.groupOverview',
                        icon: 'groupOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey:
                                    'nav.vesselManagement.groupOverviewDesc',
                                label: 'Organize all groups',
                            },
                        },
                        subMenu: [],
                    },
                    // {
                    //     key: 'platform.vesselManagement.vesselStatus',
                    //     path: `${PLATFORM_PREFIX_PATH}/vessel-management/vessel-status`,
                    //     title: 'Details',
                    //     translateKey: 'nav.vesselManagement.vesselStatus',
                    //     icon: 'vesselStatus',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [ADMIN, USER],
                    //     meta: {
                    //         description: {
                    //             translateKey:
                    //                 'nav.vesselManagement.vesselStatusDesc',
                    //             label: 'Vessel status details',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                ],
            },
            {
                key: 'platform.telephony',
                path: '',
                title: 'Telephony',
                translateKey: 'nav.telephony.telephony',
                icon: 'telephony',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.telephony.telephony',
                        label: 'Telephony',
                    },
                },
                subMenu: [],
            },
            {
                key: 'platform.mikrotikManagement',
                path: '',
                title: 'Mikrotik Management',
                translateKey: 'nav.mikrotikManagement.mikrotikManagement',
                icon: 'mikrotikManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.mikrotikManagement.mikrotikManagementDesc',
                        label: 'Mikrotik management',
                    },
                },
                subMenu: [
                    {
                        key: 'platform.mikrotikManagement.mikrotikStatus',
                        path: `${PLATFORM_PREFIX_PATH}/mikrotik-management/mikrotik-status`,
                        title: 'Mikrotik Status',
                        translateKey: 'nav.mikrotikManagement.mikrotikStatus',
                        icon: 'mikrotikStatus',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.mikrotikManagement.mikrotikStatusDesc',
                                label: 'Monitor Mikrotik status',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'platform.mikrotikManagement.addMikrotikVessel',
                        path: `${PLATFORM_PREFIX_PATH}/mikrotik-management/add-mikrotik-vessel`,
                        title: 'Add Mikrotik Vessel',
                        translateKey: 'nav.mikrotikManagement.addmikrotikVessel',
                        icon: 'addMikrotikVessel',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.mikrotikManagement.addmikrotikVesselDesc',
                                label: 'Add a new Mikrotik vessel',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'dashboards.quickAccess.hotspot',
                        path: `${PLATFORM_PREFIX_PATH}/quick-access/hotspot`,
                        title: 'Hotspot',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.hotspot',
                        icon: 'hotspot',
                        type: NAV_ITEM_TYPE_COLLAPSE,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.dashboard.quickAccess.hotspotDesc',
                                label: 'Manage hotspot settings',
                            },
                        },
                        subMenu: [
                            {
                                key: 'dashboards.quickAccess.pinGenerator',
                                path: `${PLATFORM_PREFIX_PATH}/quick-access/pin-generator`,
                                title: 'Pin Generator',
                                translateKey: 'nav.dashboard.dashboardQuickAccess.pinGenerator',
                                icon: 'pinGenerator',
                                type: NAV_ITEM_TYPE_ITEM,
                                authority: [ADMIN, USER],
                                meta: {
                                    description: {
                                        translateKey: 'nav.dashboard.quickAccess.pinGeneratorDesc',
                                        label: 'Generate pins for your dashboard',
                                    },
                                },
                                subMenu: [],
                            },
                        ],
                    },
                    {
                        key: 'dashboards.quickAccess.firewall',
                        path: `${PLATFORM_PREFIX_PATH}/quick-access/firewall`,
                        title: 'Firewall',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.firewall',
                        icon: 'firewall',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.dashboard.quickAccess.firewallDesc',
                                label: 'Manage firewall settings',
                            },
                        },
                        subMenu: [],
                    },
                ],
            },
            // {
            //     key: 'platform.emailManagement',
            //     path: '',
            //     title: 'Email Management',
            //     translateKey: 'nav.emailManagement.emailManagement',
            //     icon: 'email_management',
            //     type: NAV_ITEM_TYPE_COLLAPSE,
            //     authority: [ADMIN, USER],
            //     meta: {
            //         description: {
            //             translateKey: 'nav.emailManagement.emailManagement',
            //             label: 'Email Management',
            //         },
            //     },
            //     subMenu: [
            //         {
            //             key: 'platform.emailManagement.emailSender',
            //             path: `${PLATFORM_PREFIX_PATH}/email-management/email-sender`,
            //             title: 'Email Sender',
            //             translateKey: 'nav.emailManagement.emailSender',
            //             icon: 'emailSender',
            //             type: NAV_ITEM_TYPE_ITEM,
            //             authority: [ADMIN, USER],
            //             meta: {
            //                 description: {
            //                     translateKey: 'nav.emailManagement.emailSenderDesc',
            //                     label: 'Send emails from the platform',
            //                 },
            //             },
            //             subMenu: [],
            //         },
            //     ],
            // },
            // {
            //     key: 'platform.pinGenerator',
            //     path: '',
            //     title: 'Pin Generator',
            //     translateKey: 'nav.pinGenerator.pinGenerator',
            //     icon: 'pinGenerator',
            //     type: NAV_ITEM_TYPE_COLLAPSE,
            //     authority: [ADMIN, USER],
            //     meta: {
            //         description: {
            //             translateKey: 'nav.pinGenerator.pinGeneratorDesc',
            //             label: 'Generate and manage pins',
            //         },
            //     },
            //     subMenu: [
            //         {
            //             key: 'platform.pinGenerator.generatePin',
            //             path: `${PLATFORM_PREFIX_PATH}/pin-generator/generate-pin`,
            //             title: 'Generate Pin',
            //             translateKey: 'nav.pinGenerator.generatePin',
            //             icon: 'generatePin',
            //             type: NAV_ITEM_TYPE_ITEM,
            //             authority: [ADMIN, USER],
            //             meta: {
            //                 description: {
            //                     translateKey: 'nav.pinGenerator.generatePinDesc',
            //                     label: 'Generate new pins',
            //                 },
            //             },
            //             subMenu: [],
            //         },
            //     ],
            // },
            {
                key: 'platform.accessControl',
                path: '',
                title: 'Access Control',
                translateKey: 'nav.accessControl.accessControl',
                icon: 'accessControl',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [ADMIN, USER],
                meta: {
                    description: {
                        translateKey: 'nav.accessControl.accessControlDesc',
                        label: 'Manage user access and permissions',
                    },
                },
                subMenu: [
                    {
                        key: 'platform.accessControl.groupPermissions',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/group-permissions`,
                        title: 'Group Permissions',
                        translateKey: 'nav.accessControl.groupPermissions',
                        icon: 'groupPermissions',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.accessControl.groupPermissionsDesc',
                                label: 'Manage group permissions',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'platform.accessControl.manageOrganizations',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/manage-organizations`,
                        title: 'Manage Organizations',
                        translateKey: 'nav.accessControl.manageOrganizations',
                        icon: 'manageOrganizations',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.accessControl.manageOrganizationsDesc',
                                label: 'Manage organizations and their permissions',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'platform.accessControl.permissionManagement',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/permission-management`,
                        title: 'Permission Management',
                        translateKey: 'nav.accessControl.permissionManagement',
                        icon: 'permissionManagement',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [ADMIN, USER],
                        meta: {
                            description: {
                                translateKey: 'nav.accessControl.permissionManagementDesc',
                                label: 'Manage permissions for your application',
                            },
                        },
                        subMenu: [],
                    },
                ],
            },
        ],
    },
]

export default platformNavigationConfig
