import React from 'react'
import PermissionGuard from '@/components/shared/PermissionGuard'
import NavigationGuard from '@/components/shared/NavigationGuard'
import { usePermissions } from '@/hooks/usePermissions'

/**
 * Example component demonstrating permission system usage
 */
const PermissionExample = () => {
    const { 
        hasComponentPermission, 
        hasNavigationPermission, 
        isPermissionsLoading,
        componentPermissions,
        navigationPermissions 
    } = usePermissions()

    if (isPermissionsLoading) {
        return (
            <div className="p-6 space-y-4">
                <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            </div>
        )
    }

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Permission System Example</h1>

            {/* Permission Status */}
            <div className="bg-blue-50 p-4 rounded-lg">
                <h2 className="text-lg font-semibold mb-2">Your Permissions</h2>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <h3 className="font-medium mb-1">Component Permissions:</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {componentPermissions.map(permission => (
                                <li key={permission} className="text-green-600">
                                    {permission}
                                </li>
                            ))}
                            {componentPermissions.length === 0 && (
                                <li className="text-gray-500">No component permissions</li>
                            )}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-medium mb-1">Navigation Permissions:</h3>
                        <ul className="list-disc list-inside space-y-1">
                            {navigationPermissions.map(permission => (
                                <li key={permission} className="text-blue-600">
                                    {permission}
                                </li>
                            ))}
                            {navigationPermissions.length === 0 && (
                                <li className="text-gray-500">No navigation permissions</li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Component Permission Examples */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Component Permission Examples</h2>
                
                {/* Example 1: Vessel Status Table */}
                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Vessel Status Table</h3>
                    <p className="text-sm text-gray-600 mb-3">
                        Permission required: <code className="bg-gray-100 px-1 rounded">com_vessel_status_table_view</code>
                    </p>
                    
                    <PermissionGuard 
                        permission="com_vessel_status_table_view"
                        fallback={
                            <div className="bg-red-50 border border-red-200 p-3 rounded">
                                <p className="text-red-700">❌ You don&apos;t have permission to view the vessel status table.</p>
                            </div>
                        }
                    >
                        <div className="bg-green-50 border border-green-200 p-3 rounded">
                            <p className="text-green-700">✅ Vessel Status Table Component</p>
                            <div className="mt-2 bg-white p-2 rounded text-sm">
                                [Table would be rendered here]
                            </div>
                        </div>
                    </PermissionGuard>
                </div>

                {/* Example 2: Vessel Status Chart */}
                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Vessel Status Chart</h3>
                    <p className="text-sm text-gray-600 mb-3">
                        Permission required: <code className="bg-gray-100 px-1 rounded">com_vessel_status_chart_view</code>
                    </p>
                    
                    <PermissionGuard 
                        permission="com_vessel_status_chart_view"
                        fallback={
                            <div className="bg-red-50 border border-red-200 p-3 rounded">
                                <p className="text-red-700">❌ You don&apos;t have permission to view the vessel status chart.</p>
                            </div>
                        }
                    >
                        <div className="bg-green-50 border border-green-200 p-3 rounded">
                            <p className="text-green-700">✅ Vessel Status Chart Component</p>
                            <div className="mt-2 bg-white p-2 rounded text-sm">
                                [Chart would be rendered here]
                            </div>
                        </div>
                    </PermissionGuard>
                </div>
            </div>

            {/* Navigation Permission Examples */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Navigation Permission Examples</h2>
                
                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Navigation Items</h3>
                    <p className="text-sm text-gray-600 mb-3">
                        Navigation items that would appear in the menu based on your permissions:
                    </p>
                    
                    <div className="space-y-2">
                        <NavigationGuard 
                            permission="nav_vessel_status"
                            fallback={
                                <div className="text-red-500 text-sm">
                                    ❌ Vessel Status (nav_vessel_status)
                                </div>
                            }
                        >
                            <div className="text-green-600 text-sm">
                                ✅ Vessel Status (nav_vessel_status)
                            </div>
                        </NavigationGuard>

                        <NavigationGuard 
                            permission="nav_user_overview"
                            fallback={
                                <div className="text-red-500 text-sm">
                                    ❌ User Overview (nav_user_overview)
                                </div>
                            }
                        >
                            <div className="text-green-600 text-sm">
                                ✅ User Overview (nav_user_overview)
                            </div>
                        </NavigationGuard>

                        <NavigationGuard 
                            permission="nav_dashboard_analytic"
                            fallback={
                                <div className="text-red-500 text-sm">
                                    ❌ Dashboard Analytics (nav_dashboard_analytic)
                                </div>
                            }
                        >
                            <div className="text-green-600 text-sm">
                                ✅ Dashboard Analytics (nav_dashboard_analytic)
                            </div>
                        </NavigationGuard>
                    </div>
                </div>
            </div>

            {/* Manual Permission Checks */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Manual Permission Checks</h2>
                
                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Using Permission Hooks Directly</h3>
                    <div className="space-y-2 text-sm">
                        <p>
                            <strong>Can view table:</strong> {' '}
                            <span className={hasComponentPermission('com_vessel_status_table_view') ? 'text-green-600' : 'text-red-600'}>
                                {hasComponentPermission('com_vessel_status_table_view') ? 'Yes' : 'No'}
                            </span>
                        </p>
                        <p>
                            <strong>Can view chart:</strong> {' '}
                            <span className={hasComponentPermission('com_vessel_status_chart_view') ? 'text-green-600' : 'text-red-600'}>
                                {hasComponentPermission('com_vessel_status_chart_view') ? 'Yes' : 'No'}
                            </span>
                        </p>
                        <p>
                            <strong>Can access vessel status nav:</strong> {' '}
                            <span className={hasNavigationPermission('nav_vessel_status') ? 'text-green-600' : 'text-red-600'}>
                                {hasNavigationPermission('nav_vessel_status') ? 'Yes' : 'No'}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Usage Code Examples */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Code Examples</h2>
                
                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Using PermissionGuard</h3>
                    <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`<PermissionGuard 
    permission="com_vessel_status_table_view"
    fallback={<div>No permission</div>}
>
    <VesselStatusTable />
</PermissionGuard>`}
                    </pre>
                </div>

                <div className="border rounded-lg p-4">
                    <h3 className="font-medium mb-2">Using Permission Hooks</h3>
                    <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`const { hasComponentPermission, isPermissionsLoading } = usePermissions()

if (isPermissionsLoading) return <Loading />

return (
    <div>
        {hasComponentPermission('com_vessel_status_table_view') && (
            <VesselStatusTable />
        )}
    </div>
)`}
                    </pre>
                </div>
            </div>
        </div>
    )
}

export default PermissionExample