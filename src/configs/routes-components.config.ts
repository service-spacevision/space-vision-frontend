

// Type definitions for routes structure
export interface RouteComponent {
  id: string
  name: string
  type: string
}

export interface RouteTab {
  id: string
  name: string
}

export interface RouteItem {
  id: string
  name: string
  path: string
  children?: RouteItem[]
  components?: RouteComponent[]
  tab?: RouteTab[]
}

// All available components across the application
const allComponents = {
  // Dashboard Components
  comp_dashboard_analytic_overview: "Overview",
  comp_dashboard_analytic_charts: "Charts",
  comp_dashboard_analytic_metrics: "Metrics",
  comp_dashboard_analytic_reports: "Reports",
  
  // Quick Access Components - Vessel Status
  comp_dashboard_quick_access_vessel_status_container: "Vessel Status Container",
  comp_dashboard_quick_access_vessel_status_table: "Usage Summary Table",
  comp_dashboard_quick_access_vessel_status_chart: "Usage Chart",
  comp_dashboard_quick_access_vessel_status_filter: "Filter Modal",
  comp_dashboard_quick_access_vessel_status_search: "Shared Search",
  comp_dashboard_quick_access_vessel_status_stats: "Usage Stats",
  
  comp_dashboard_quick_access_user_overview_users: "Users",
  comp_dashboard_quick_access_user_overview_statistics: "Statistics",
  comp_dashboard_quick_access_user_overview_activity: "Activity",
  
  // Platform - User Management Components
  comp_platform_user_management_user_overview_list: "User List",
  comp_platform_user_management_user_overview_details: "User Details",
  comp_platform_user_management_user_overview_permissions: "User Permissions",
  
  comp_platform_user_management_role_management_roles: "Roles",
  comp_platform_user_management_role_management_permissions: "Permissions",
  comp_platform_user_management_role_management_assignments: "Role Assignments",
  
  // Platform - Crew Management Components
  comp_platform_crew_management_crew_login_active_sessions: "Active Sessions",
  comp_platform_crew_management_crew_login_login_history: "Login History",
  comp_platform_crew_management_crew_login_authentication: "Authentication",
  
  // Platform - Vessel Management Components
  comp_platform_vessel_management_vessel_overview_list: "Vessel List",
  comp_platform_vessel_management_vessel_overview_details: "Vessel Details",
  comp_platform_vessel_management_vessel_overview_monitoring: "Monitoring",
  comp_platform_vessel_management_vessel_overview_maintenance: "Maintenance",
  
  comp_platform_vessel_management_group_overview_groups: "Groups",
  comp_platform_vessel_management_group_overview_assignments: "Group Assignments",
  comp_platform_vessel_management_group_overview_management: "Group Management",
  
  // Platform - Mikrotik Management Components
  comp_platform_mikrotik_management_mikrotik_status_overview: "Mikrotik Overview",
  comp_platform_mikrotik_management_mikrotik_status_health: "Health Status",
  comp_platform_mikrotik_management_mikrotik_status_performance: "Performance",
  
  comp_platform_mikrotik_management_add_mikrotik_vessel_form: "Add Vessel Form",
  comp_platform_mikrotik_management_add_mikrotik_vessel_configuration: "Configuration",
  comp_platform_mikrotik_management_add_mikrotik_vessel_validation: "Validation",
  
  comp_platform_mikrotik_management_hotspot_pin_generator_generator: "Pin Generator",
  comp_platform_mikrotik_management_hotspot_pin_generator_history: "Generation History",
  comp_platform_mikrotik_management_hotspot_pin_generator_settings: "Generator Settings",
  
  comp_platform_mikrotik_management_firewall_rules: "Firewall Rules",
  comp_platform_mikrotik_management_firewall_settings: "Firewall Settings",
  comp_platform_mikrotik_management_firewall_monitoring: "Firewall Monitoring",
  
  // Platform - Access Control Components
  comp_platform_access_control_group_permissions_groups: "Permission Groups",
  comp_platform_access_control_group_permissions_assignments: "Permission Assignments",
  comp_platform_access_control_group_permissions_management: "Permission Management",
  
  comp_platform_access_control_manage_organizations_list: "Organization List",
  comp_platform_access_control_manage_organizations_details: "Organization Details",
  comp_platform_access_control_manage_organizations_settings: "Organization Settings",
  
  comp_platform_access_control_permission_management_permissions: "Permissions",
  comp_platform_access_control_permission_management_roles: "Permission Roles",
  comp_platform_access_control_permission_management_policies: "Permission Policies",
  
  // Platform - Telephony Components
  comp_platform_telephony_calls: "Call Management",
  comp_platform_telephony_settings: "Telephony Settings",
  comp_platform_telephony_logs: "Call Logs",
};

const RoutesData: RouteItem[] = [
  {
    id: "nav_dashboard",
    name: "Dashboard",
    path: "",
    children: [
      {
        id: "nav_dashboard_analytic",
        name: "Analytic",
        path: "/dashboards/analytic",
        components: [
          {
            id: "comp_dashboard_analytic_overview",
            name: "Overview",
            type: "display",
          },
          {
            id: "comp_dashboard_analytic_charts",
            name: "Charts",
            type: "view",
          },
          {
            id: "comp_dashboard_analytic_metrics",
            name: "Metrics",
            type: "display",
          },
          {
            id: "comp_dashboard_analytic_reports",
            name: "Reports",
            type: "display",
          },
        ],
      },
      {
        id: "nav_dashboard_quick_access",
        name: "Quick Access",
        path: "",
        children: [
          {
            id: "nav_vessel_status",
            name: "Vessel Status",
            path: "/dashboards/quick-access/vessel-status",
            components: [
              {
                id: "comp_dashboard_quick_access_vessel_status_container",
                name: "Vessel Status Container",
                type: "container",
              },
              {
                id: "comp_dashboard_quick_access_vessel_status_table",
                name: "Usage Summary Table",
                type: "view",
              },
              {
                id: "comp_dashboard_quick_access_vessel_status_chart",
                name: "Usage Chart",
                type: "view",
              },
              {
                id: "comp_dashboard_quick_access_vessel_status_filter",
                name: "Filter Modal",
                type: "modal",
              },
              {
                id: "comp_dashboard_quick_access_vessel_status_search",
                name: "Shared Search",
                type: "utility",
              },
              {
                id: "comp_dashboard_quick_access_vessel_status_stats",
                name: "Usage Stats",
                type: "display",
              },
            ],
          },
          {
            id: "nav_user_overview",
            name: "User Overview",
            path: "/dashboards/quick-access/user-overview",
            components: [
              {
                id: "comp_dashboard_quick_access_user_overview_users",
                name: "Users",
                type: "display",
              },
              {
                id: "comp_dashboard_quick_access_user_overview_statistics",
                name: "Statistics",
                type: "display",
              },
              {
                id: "comp_dashboard_quick_access_user_overview_activity",
                name: "Activity",
                type: "display",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nav_platform",
    name: "Platform",
    path: "",
    children: [
      {
        id: "nav_platform_user_management",
        name: "User Management",
        path: "",
        children: [
          {
            id: "nav_platform_user_management_overview",
            name: "User Overview",
            path: "/dashboards/quick-access/user-overview",
            tab: [
              {
                id: "comp_platform_user_management_user_overview_list",
                name: "User List",
              },
              {
                id: "comp_platform_user_management_user_overview_details",
                name: "User Details",
              },
              {
                id: "comp_platform_user_management_user_overview_permissions",
                name: "User Permissions",
              },
            ],
          },
          {
            id: "nav_platform_user_management_role_management",
            name: "Role Management",
            path: "/platform/user-management/role-management",
            tab: [
              {
                id: "comp_platform_user_management_role_management_roles",
                name: "Roles",
              },
              {
                id: "comp_platform_user_management_role_management_permissions",
                name: "Permissions",
              },
              {
                id: "comp_platform_user_management_role_management_assignments",
                name: "Role Assignments",
              },
            ],
          },
        ],
      },
      {
        id: "nav_platform_crew_management",
        name: "Crew Management",
        path: "",
        children: [
          {
            id: "nav_platform_crew_management_crew_login",
            name: "Crew Login",
            path: "/platform/crew-management/crew-login",
            tab: [
              {
                id: "comp_platform_crew_management_crew_login_active_sessions",
                name: "Active Sessions",
              },
              {
                id: "comp_platform_crew_management_crew_login_login_history",
                name: "Login History",
              },
              {
                id: "comp_platform_crew_management_crew_login_authentication",
                name: "Authentication",
              },
            ],
          },
        ],
      },
      {
        id: "nav_platform_vessel_management",
        name: "Vessel Management",
        path: "",
        children: [
          {
            id: "nav_platform_vessel_management_vessel_overview",
            name: "Vessel Overview",
            path: "/platform/vessel-management/vessel-overview",
            tab: [
              {
                id: "comp_platform_vessel_management_vessel_overview_list",
                name: "Vessel List",
              },
              {
                id: "comp_platform_vessel_management_vessel_overview_details",
                name: "Vessel Details",
              },
              {
                id: "comp_platform_vessel_management_vessel_overview_monitoring",
                name: "Monitoring",
              },
              {
                id: "comp_platform_vessel_management_vessel_overview_maintenance",
                name: "Maintenance",
              },
            ],
          },
          {
            id: "nav_platform_vessel_management_group_overview",
            name: "Group Management",
            path: "/platform/vessel-management/group-overview",
            tab: [
              {
                id: "comp_platform_vessel_management_group_overview_groups",
                name: "Groups",
              },
              {
                id: "comp_platform_vessel_management_group_overview_assignments",
                name: "Group Assignments",
              },
              {
                id: "comp_platform_vessel_management_group_overview_management",
                name: "Group Management",
              },
            ],
          },
        ],
      },
      {
        id: "nav_platform_telephony",
        name: "Telephony",
        path: "/platform/telephony",
        tab: [
          {
            id: "comp_platform_telephony_calls",
            name: "Call Management",
          },
          {
            id: "comp_platform_telephony_settings",
            name: "Telephony Settings",
          },
          {
            id: "comp_platform_telephony_logs",
            name: "Call Logs",
          },
        ],
      },
      {
        id: "nav_platform_mikrotik_management",
        name: "Mikrotik Management",
        path: "",
        children: [
          {
            id: "nav_platform_mikrotik_management_mikrotik_status",
            name: "Mikrotik Status",
            path: "/platform/mikrotik-management/mikrotik-status",
            tab: [
              {
                id: "comp_platform_mikrotik_management_mikrotik_status_overview",
                name: "Mikrotik Overview",
              },
              {
                id: "comp_platform_mikrotik_management_mikrotik_status_health",
                name: "Health Status",
              },
              {
                id: "comp_platform_mikrotik_management_mikrotik_status_performance",
                name: "Performance",
              },
            ],
          },
          {
            id: "nav_platform_mikrotik_management_add_mikrotik_vessel",
            name: "Add Mikrotik Vessel",
            path: "/platform/mikrotik-management/add-mikrotik-vessel",
            tab: [
              {
                id: "comp_platform_mikrotik_management_add_mikrotik_vessel_form",
                name: "Add Vessel Form",
              },
              {
                id: "comp_platform_mikrotik_management_add_mikrotik_vessel_configuration",
                name: "Configuration",
              },
              {
                id: "comp_platform_mikrotik_management_add_mikrotik_vessel_validation",
                name: "Validation",
              },
            ],
          },
          {
            id: "nav_platform_mikrotik_management_mikrotik_vessels",
            name: "Mikrotik Vessel",
            path: "/platform/mikrotik-management/mikrotik-vessel",
          },
          {
            id: "nav_platform_mikrotik_management_hotspot",
            name: "Hotspot",
            path: "",
            children: [
              {
                id: "nav_platform_mikrotik_management_hotspot_pin_generator",
                name: "Pin Generator",
                path: "/platform/quick-access/pin-generator",
                tab: [
                  {
                    id: "comp_platform_mikrotik_management_hotspot_pin_generator_generator",
                    name: "Pin Generator",
                  },
                  {
                    id: "comp_platform_mikrotik_management_hotspot_pin_generator_history",
                    name: "Generation History",
                  },
                  {
                    id: "comp_platform_mikrotik_management_hotspot_pin_generator_settings",
                    name: "Generator Settings",
                  },
                ],
              },
            ],
          },
          {
            id: "nav_platform_mikrotik_management_firewall",
            name: "Firewall",
            path: "/platform/quick-access/firewall",
            tab: [
              {
                id: "comp_platform_mikrotik_management_firewall_rules",
                name: "Firewall Rules",
              },
              {
                id: "comp_platform_mikrotik_management_firewall_settings",
                name: "Firewall Settings",
              },
              {
                id: "comp_platform_mikrotik_management_firewall_monitoring",
                name: "Firewall Monitoring",
              },
            ],
          },
        ],
      },
      {
        id: "nav_platform_access_control",
        name: "Access Control",
        path: "",
        children: [
          {
            id: "nav_platform_access_control_group_permissions",
            name: "Group Permissions",
            path: "/platform/access-control/group-permissions",
            tab: [
              {
                id: "comp_platform_access_control_group_permissions_groups",
                name: "Permission Groups",
              },
              {
                id: "comp_platform_access_control_group_permissions_assignments",
                name: "Permission Assignments",
              },
              {
                id: "comp_platform_access_control_group_permissions_management",
                name: "Permission Management",
              },
            ],
          },
          {
            id: "nav_platform_access_control_manage_organizations",
            name: "Manage Organizations",
            path: "/platform/access-control/manage-organizations",
            tab: [
              {
                id: "comp_platform_access_control_manage_organizations_list",
                name: "Organization List",
              },
              {
                id: "comp_platform_access_control_manage_organizations_details",
                name: "Organization Details",
              },
              {
                id: "comp_platform_access_control_manage_organizations_settings",
                name: "Organization Settings",
              },
            ],
          },
          {
            id: "nav_platform_access_control_permission_management",
            name: "Permission Management",
            path: "/platform/access-control/permission-management",
            tab: [
              {
                id: "comp_platform_access_control_permission_management_permissions",
                name: "Permissions",
              },
              {
                id: "comp_platform_access_control_permission_management_roles",
                name: "Permission Roles",
              },
              {
                id: "comp_platform_access_control_permission_management_policies",
                name: "Permission Policies",
              },
            ],
          },
        ],
      },
      {
        id: "nav_platform_organization_management",
        name: "Organization Management",
        path: "",
        children: [
          {
            id: "nav_platform_organization_management_organization_overview",
            name: "Organization Overview",
            path: "/platform/organization-management/organization-overview",
            tab: [
              {
                id: "comp_platform_organization_management_organization_overview_details",
                name: "Overview Details",
              },
              {
                id: "comp_platform_organization_management_organization_overview_settings",
                name: "Overview Settings",
              },
            ],
          },
        ],
      },
    ],
  },
];

export { allComponents, RoutesData };
export default RoutesData;