import { DASHBOARDS_PREFIX_PATH, PLATFORM_PREFIX_PATH } from '@/constants/route.constant'
import {
    NAV_ITEM_TYPE_TITLE,
    NAV_ITEM_TYPE_COLLAPSE,
    NAV_ITEM_TYPE_ITEM,
} from '@/constants/navigation.constant'
// import { ADMIN, USER } from '@/constants/roles.constant'
import type { NavigationTree } from '@/@types/navigation'

const platformNavigationConfig: NavigationTree[] = [
    {
        key: 'nav_platform',
        path: '',
        title: 'Platform',
        translateKey: 'nav.platformManagement',
        icon: 'platformManagement',
        type: NAV_ITEM_TYPE_TITLE,
        authority: [],
        meta: {
            horizontalMenu: {
                layout: 'columns',
                columns: 4,
            },
        },
        subMenu: [
            {
                key: 'nav_platform_user_management',
                path: '',
                title: 'User Management',
                translateKey: 'nav.userManagement.userManagement',
                icon: 'userManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.userManagement.userManagement_desc',
                        label: 'User management',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_user_management_overview',
                        path: `${DASHBOARDS_PREFIX_PATH}/quick-access/user-overview`,
                        title: 'User Overview',
                        translateKey: 'nav.userManagement.userOverview',
                        icon: 'userOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.userManagement.userOverview_desc',
                                label: 'User overview and details',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'nav_platform_user_management_role_management',
                        path: `${PLATFORM_PREFIX_PATH}/user-management/role-management`,
                        title: 'Role Management',
                        translateKey: 'nav.userManagement.roleManagement',
                        icon: 'role_management',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
                key: 'nav_platform_crew_management',
                path: '',
                title: 'Crew Management',
                translateKey: 'nav.crewManagement.crewManagement',
                icon: 'crewManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.crewManagement.crewManagementDesc',
                        label: 'Crew management',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_crew_management_crew_login',
                        path: `${PLATFORM_PREFIX_PATH}/crew-management/crew-login`,
                        title: 'Crew Login',
                        translateKey: 'nav.crewManagement.crewLogin',
                        icon: 'crewLogin',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
                key: 'nav_platform_vessel_management',
                path: '',
                title: 'Vessel Management',
                translateKey: 'nav.vesselManagement.vesselManagement',
                icon: 'vesselManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.vesselManagement.vesselManagementDesc',
                        label: 'Manage and track vessels',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_vessel_management_vessel_overview',
                        path: `${PLATFORM_PREFIX_PATH}/vessel-management/vessel-overview`,
                        title: 'Vessel Overview',
                        translateKey: 'nav.vesselManagement.vesselOverview',
                        icon: 'vesselOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
                        key: 'nav_platform_vessel_management_group_overview',
                        path: `${PLATFORM_PREFIX_PATH}/vessel-management/group-overview`,
                        title: 'Group Management',
                        translateKey: 'nav.vesselManagement.groupOverview',
                        icon: 'groupOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
            // {
            //     key: 'nav_platform_telephony',
            //     path: '',
            //     title: 'Telephony',
            //     translateKey: 'nav.telephony.telephony',
            //     icon: 'telephony',
            //     type: NAV_ITEM_TYPE_COLLAPSE,
            //     authority: [],
            //     meta: {
            //         description: {
            //             translateKey: 'nav.telephony.telephony',
            //             label: 'Telephony',
            //         },
            //     },
            //     subMenu: [],
            // },
            {
                key: 'nav_platform_mikrotik_management',
                path: '',
                title: 'Smartbox Management',
                translateKey: 'nav.smartboxManagement.smartboxManagement',
                icon: 'mikrotikManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.smartboxManagement.smartboxManagementDesc',
                        label: 'Smartbox management',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_mikrotik_management_mikrotik_status',
                        path: `${PLATFORM_PREFIX_PATH}/smartbox-management/smartbox-status`,
                        title: 'Smartbox Status',
                        translateKey: 'nav.smartboxManagement.smartboxStatus',
                        icon: 'mikrotikStatus',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.smartboxManagement.smartboxStatusDesc',
                                label: 'Monitor Smartbox status',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'nav_platform_mikrotik_management_add_mikrotik_vessel',
                        path: `${PLATFORM_PREFIX_PATH}/smartbox-management/add-smartbox-vessel`,
                        title: 'Add Smartbox Vessel',
                        translateKey: 'nav.smartboxManagement.addsmartboxVessel',
                        icon: 'addMikrotikVessel',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.smartboxManagement.addSmartboxVesselDesc',
                                label: 'Add a new Smartbox vessel',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'nav_platform_mikrotik_management_mikrotik_vessels',
                        path: `${PLATFORM_PREFIX_PATH}/smartbox-management/smartbox-vessels`,
                        title: 'Smartbox Vessels',
                        translateKey: 'nav.smartboxManagement.smartboxVessels',
                        icon: 'mikrotikVessels',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.smartboxManagement.smartboxVesselsDesc',
                                label: 'Manage Smartbox vessels',
                            },
                        },
                        subMenu: [],
                    },
                    {
                        key: 'nav_platform_mikrotik_management_hotspot',
                        path: `${PLATFORM_PREFIX_PATH}/quick-access/hotspot`,
                        title: 'Hotspot',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.hotspot',
                        icon: 'hotspot',
                        type: NAV_ITEM_TYPE_COLLAPSE,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.dashboard.quickAccess.hotspotDesc',
                                label: 'Manage hotspot settings',
                            },
                        },
                        subMenu: [
                            {
                                key: 'nav_platform_mikrotik_management_hotspot_pin_generator',
                                path: `${PLATFORM_PREFIX_PATH}/smartbox-management/hotspot/pin-generator`,
                                title: 'Pin Generator',
                                translateKey: 'nav.dashboard.dashboardQuickAccess.pinGenerator',
                                icon: 'pinGenerator',
                                type: NAV_ITEM_TYPE_ITEM,
                                authority: [],
                                meta: {
                                    description: {
                                        translateKey: 'nav.dashboard.quickAccess.pinGeneratorDesc',
                                        label: 'Generate pins for your dashboard',
                                    },
                                },
                                subMenu: [],
                            },
                            {
                                // All pin list navigation
                                key: 'nav_platform_mikrotik_management_hotspot_pin_list',
                                path: `${PLATFORM_PREFIX_PATH}/smartbox-management/hotspot/pin-list`,
                                title: 'Pin List',
                                translateKey: 'nav.pinGenerator.pinList',
                                icon: 'pinList',
                                type: NAV_ITEM_TYPE_ITEM,
                                authority: [],
                                meta: {
                                    description: {
                                        translateKey: 'nav.dashboard.quickAccess.pinListDesc',
                                        label: 'View and manage your pin list',
                                    },
                                },
                                subMenu: [],
                            }
                        ],
                    },
                    {
                        key: 'nav_platform_mikrotik_management_firewall',
                        path: `${PLATFORM_PREFIX_PATH}/quick-access/firewall`,
                        title: 'Firewall',
                        translateKey: 'nav.dashboard.dashboardQuickAccess.firewall',
                        icon: 'firewall',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
                key: 'nav_platform_access_control',
                path: '',
                title: 'Access Control',
                translateKey: 'nav.accessControl.accessControl',
                icon: 'accessControl',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.accessControl.accessControlDesc',
                        label: 'Manage user access and permissions',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_access_control_group_permissions',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/group-permissions`,
                        title: 'Group Permissions',
                        translateKey: 'nav.accessControl.groupPermissions',
                        icon: 'groupPermissions',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.accessControl.groupPermissionsDesc',
                                label: 'Manage group permissions',
                            },
                        },
                        subMenu: [],
                    },
                     {
                        key: 'nav_platform_access_control_mikrotik_permissions',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/mikrotik-permissions`,
                        title: 'Sandbox Permissions',
                        translateKey: 'nav.accessControl.sandboxPermissions',
                        icon: 'mikrotikPermissions',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.accessControl.sandboxPermissionsDesc',
                                label: 'Manage Sandbox permissions',
                            },
                        },
                        subMenu: [],
                    },
                    // {
                    //     key: 'nav_platform_access_control_manage_organizations',
                    //     path: `${PLATFORM_PREFIX_PATH}/access-control/manage-organizations`,
                    //     title: 'Manage Organizations',
                    //     translateKey: 'nav.accessControl.manageOrganizations',
                    //     icon: 'manageOrganizations',
                    //     type: NAV_ITEM_TYPE_ITEM,
                    //     authority: [],
                    //     meta: {
                    //         description: {
                    //             translateKey: 'nav.accessControl.manageOrganizationsDesc',
                    //             label: 'Manage organizations and their permissions',
                    //         },
                    //     },
                    //     subMenu: [],
                    // },
                    {
                        key: 'nav_platform_access_control_permission_management',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/permission-management`,
                        title: 'Permission Management',
                        translateKey: 'nav.accessControl.permissionManagement',
                        icon: 'permissionManagement',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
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
            {
                key: 'nav_platform_organization_management',
                path: '',
                title: 'Organization',
                translateKey: 'nav.organizationManagement.organizationManagement',
                icon: 'organizationManagement',
                type: NAV_ITEM_TYPE_COLLAPSE,
                authority: [],
                meta: {
                    description: {
                        translateKey: 'nav.organizationManagement.organizationManagementDesc',
                        label: 'Manage organizations',
                    },
                },
                subMenu: [
                    {
                        key: 'nav_platform_organization_management_organization_overview',
                        path: `${PLATFORM_PREFIX_PATH}/access-control/manage-organizations`,
                        title: 'Manage Organizations',
                        translateKey: 'nav.organizationManagement.organizationOverview',
                        icon: 'organizationOverview',
                        type: NAV_ITEM_TYPE_ITEM,
                        authority: [],
                        meta: {
                            description: {
                                translateKey: 'nav.organizationManagement.organizationOverviewDesc',
                                label: 'Manage organization overview',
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
