'use client'

import { usePermissions } from '@/hooks/api/usePermissions'
import { useNavigation } from '@/components/template/Navigation/NavigationContext'

export default function PermissionTestComponent() {
    const { permissions, navigationPermissions, loading, error } = usePermissions()
    const { navigationTree, filteredNavigationTree } = useNavigation()

    if (loading) {
        return (
            <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Loading Permissions...</h3>
                <div className="animate-pulse">
                    <div className="h-4 bg-blue-200 dark:bg-blue-800 rounded w-1/2 mb-2"></div>
                    <div className="h-4 bg-blue-200 dark:bg-blue-800 rounded w-3/4"></div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <h3 className="text-lg font-semibold mb-2 text-red-800 dark:text-red-200">
                    Error Loading Permissions
                </h3>
                <p className="text-red-600 dark:text-red-300">{error}</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Permission Summary */}
            <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Permission Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{permissions.length}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Permissions</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{navigationPermissions.length}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Navigation Permissions</p>
                    </div>
                    <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">{filteredNavigationTree.length}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Visible Navigation Items</p>
                    </div>
                </div>
            </div>

            {/* Navigation Permissions */}
            <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-green-800 dark:text-green-200">
                    Your Navigation Permissions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {navigationPermissions.map((permission) => (
                        <div
                            key={permission.id}
                            className="p-3 bg-white dark:bg-gray-700 rounded border border-green-200 dark:border-green-700"
                        >
                            <div className="font-medium text-green-800 dark:text-green-200">
                                {permission.name}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {permission.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Original Navigation */}
                <div className="p-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 text-orange-800 dark:text-orange-200">
                        Original Navigation Tree ({navigationTree.length} items)
                    </h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                        {navigationTree.map((item) => (
                            <div key={item.key} className="text-sm">
                                <div className="font-medium">{item.title}</div>
                                {item.subMenu.map((subItem) => (
                                    <div key={subItem.key} className="ml-4 text-gray-600 dark:text-gray-400">
                                        • {subItem.title}
                                        {subItem.subMenu.map((subSubItem) => (
                                            <div key={subSubItem.key} className="ml-4 text-gray-500 dark:text-gray-500">
                                                - {subSubItem.title}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Filtered Navigation */}
                <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <h3 className="text-lg font-semibold mb-4 text-blue-800 dark:text-blue-200">
                        Filtered Navigation Tree ({filteredNavigationTree.length} items)
                    </h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                        {filteredNavigationTree.map((item) => (
                            <div key={item.key} className="text-sm">
                                <div className="font-medium">{item.title}</div>
                                {item.subMenu.map((subItem) => (
                                    <div key={subItem.key} className="ml-4 text-gray-600 dark:text-gray-400">
                                        • {subItem.title}
                                        {subItem.subMenu.map((subSubItem) => (
                                            <div key={subSubItem.key} className="ml-4 text-gray-500 dark:text-gray-500">
                                                - {subSubItem.title}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}