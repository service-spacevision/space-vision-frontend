'use client'

import React, { useState, useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Checkbox } from '@/components/ui/Checkbox'
import { Button } from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { Dialog } from '@/components/ui/Dialog'
import { HiOutlineSearch, HiOutlineShieldCheck, HiOutlineX, HiChevronRight, HiChevronDown, HiOutlineHome, HiOutlineCog, HiOutlineViewGrid, HiOutlineFolder, HiOutlineFolderOpen, HiOutlineCollection, HiOutlineTemplate, HiOutlineCube, HiCheck } from 'react-icons/hi'
import { useRoleManagementStore } from '../_store/roleManagementStore'
import { RoutesData } from '@/configs/routes-components.config'
import type { RouteItem, RouteTab, RouteComponent } from '@/configs/routes-components.config'
import { usePermissions } from '../_api/useRoles'
import type { Permission } from '../types'
import { HiCursorArrowRays } from 'react-icons/hi2'

interface PermissionsMultiSelectProps {
    selectedPermissions: number[]
    onPermissionsChange: (permissions: number[]) => void
}

const PermissionsMultiSelect = ({ selectedPermissions, onPermissionsChange }: PermissionsMultiSelectProps) => {
    const [searchInput, setSearchInput] = useState('')
    const { showPermissionDialog, setShowPermissionDialog } = useRoleManagementStore()
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set())
    const [tempSelectedPermissions, setTempSelectedPermissions] = useState<string[]>([])
    const { data: permissions = [] } = usePermissions()

    // Helper function to get appropriate icon for route/component/tab
    const getIcon = (type: 'route' | 'component' | 'tab', name?: string, level?: number) => {
        const iconClass = "w-4 h-4 text-gray-500 dark:text-gray-400"
        
        if (type === 'route') {
            if (level === 0) {
                // Main menu items
                if (name?.toLowerCase().includes('dashboard')) return <HiOutlineHome className={iconClass} />
                if (name?.toLowerCase().includes('settings')) return <HiOutlineCog className={iconClass} />
                return <HiOutlineViewGrid className={iconClass} />
            } else {
                // Submenu items
                return <HiOutlineFolder className={iconClass} />
            }
        }
        
        if (type === 'component') {
            return <HiOutlineCube className={iconClass} />
        }
        
        if (type === 'tab') {
            return <HiOutlineTemplate className={iconClass} />
        }
        
        return <HiOutlineCollection className={iconClass} />
    }

    // Initialize temp selections when dialog opens - convert permission IDs back to route IDs
    const handleDialogOpen = () => {
        // Convert current permission IDs back to route IDs for the UI
        const routeIds = selectedPermissions.map(permissionId => {
            const matchedPermission = permissions.find((perm: Permission) => perm.id === permissionId)
            return matchedPermission ? matchedPermission.name : permissionId.toString()
        })
        setTempSelectedPermissions(routeIds)
        setShowPermissionDialog(true)
    }

    // Reset temp selections when dialog is cancelled
    const handleDialogCancel = () => {
        setTempSelectedPermissions([])
        setShowPermissionDialog(false)
    }

    // Tree search filter
    const filterTree = useMemo(() => {
        return (nodes: RouteItem[]): RouteItem[] => {
            if (!searchInput.trim()) return nodes
            const search = searchInput.toLowerCase()
            const filterNode = (node: RouteItem): RouteItem | null => {
                const matches = node.name.toLowerCase().includes(search) || (node.path && node.path.toLowerCase().includes(search))
                const filteredChildren = node.children?.map(filterNode).filter((n): n is RouteItem => Boolean(n)) || []
                const filteredTabs = node.tab?.filter((tab: RouteTab) => tab.name.toLowerCase().includes(search)) || []
                const filteredComponents = node.components?.filter((comp: RouteComponent) => comp.name.toLowerCase().includes(search)) || []
                if (matches || filteredChildren.length > 0 || filteredTabs.length > 0 || filteredComponents.length > 0) {
                    return {
                        ...node,
                        children: filteredChildren,
                        tab: filteredTabs,
                        components: filteredComponents
                    }
                }
                return null
            }
            return nodes.map(filterNode).filter((n): n is RouteItem => Boolean(n))
        }
    }, [searchInput])

    const filteredRoutes = useMemo(() => filterTree(RoutesData), [filterTree])

    // Helper function to get permission ID by matching route/component/tab ID with permission name
    const getPermissionIdByRouteId = (routeId: string): number | null => {
        const matchedPermission = permissions.find((perm: Permission) => perm.name === routeId)
        return matchedPermission ? matchedPermission.id : null
    }

    // Helper function to convert route selections to final permission IDs
    const convertToPermissionIds = (routeIds: string[]): number[] => {
        const permissionIds: number[] = []
        routeIds.forEach(routeId => {
            const permissionId = getPermissionIdByRouteId(routeId)
            if (permissionId !== null) {
                permissionIds.push(permissionId)
            }
        })
        return permissionIds
    }

    // Handle Done button click - convert route IDs to permission IDs and update
    const handleDone = () => {
        const permissionIds = convertToPermissionIds(tempSelectedPermissions)
        onPermissionsChange(permissionIds)
        setShowPermissionDialog(false)
    }

    // Helper function to get all parent IDs for a given route/component/tab
    const getParentIds = (targetId: string): string[] => {
        const parents: string[] = []
        
        const findParents = (nodes: RouteItem[], currentPath: string[] = []): boolean => {
            for (const node of nodes) {
                const newPath = [...currentPath, node.id]
                
                // Check if target is this node
                if (node.id === targetId) {
                    parents.push(...currentPath)
                    return true
                }
                
                // Check in tabs
                if (node.tab) {
                    for (const tab of node.tab) {
                        if (tab.id === targetId) {
                            parents.push(...newPath)
                            return true
                        }
                    }
                }
                
                // Check in components
                if (node.components) {
                    for (const comp of node.components) {
                        if (comp.id === targetId) {
                            parents.push(...newPath)
                            return true
                        }
                    }
                }
                
                // Check in children
                if (node.children && findParents(node.children, newPath)) {
                    return true
                }
            }
            return false
        }
        
        findParents(RoutesData)
        return parents
    }

    // Helper function to get all child IDs for a given route
    const getChildIds = (targetId: string): string[] => {
        const children: string[] = []
        
        const findChildren = (nodes: RouteItem[]): void => {
            for (const node of nodes) {
                if (node.id === targetId) {
                    // Add all children, tabs, and components
                    if (node.children) {
                        node.children.forEach(child => {
                            children.push(child.id)
                            collectAllDescendants(child, children)
                        })
                    }
                    if (node.tab) {
                        node.tab.forEach(tab => children.push(tab.id))
                    }
                    if (node.components) {
                        node.components.forEach(comp => children.push(comp.id))
                    }
                    return
                }
                
                if (node.children) {
                    findChildren(node.children)
                }
            }
        }
        
        findChildren(RoutesData)
        return children
    }

    // Helper function to collect all descendants recursively
    const collectAllDescendants = (node: RouteItem, collector: string[]): void => {
        if (node.children) {
            node.children.forEach(child => {
                collector.push(child.id)
                collectAllDescendants(child, collector)
            })
        }
        if (node.tab) {
            node.tab.forEach(tab => collector.push(tab.id))
        }
        if (node.components) {
            node.components.forEach(comp => collector.push(comp.id))
        }
    }

    // Helper function to check if an item is auto-selected (selected because of children)
    const isAutoSelected = (id: string): boolean => {
        if (!isSelected(id)) return false
        
        const childIds = getChildIds(id)
        return childIds.some(childId => isSelected(childId))
    }

    const isSelected = (id: string) => tempSelectedPermissions.includes(id)

    const handleToggle = (id: string) => {
        let newSelections = [...tempSelectedPermissions]
        
        if (isSelected(id)) {
            // Removing: remove this item and all its children
            const childIds = getChildIds(id)
            newSelections = newSelections.filter(permId => 
                permId !== id && !childIds.includes(permId)
            )
        } else {
            // Adding: add this item and auto-select parents
            newSelections = newSelections.filter(permId => permId !== id)
            newSelections.push(id)
            
            // Auto-select all parents
            const parentIds = getParentIds(id)
            parentIds.forEach(parentId => {
                if (!newSelections.includes(parentId)) {
                    newSelections.push(parentId)
                }
            })
        }
        
        setTempSelectedPermissions(newSelections)
    }

    const handleSelectAll = () => {
        const allIds: string[] = []
        const collectIds = (node: RouteItem) => {
            allIds.push(node.id)
            node.children?.forEach((child: RouteItem) => collectIds(child))
            node.tab?.forEach((tab: RouteTab) => {
                allIds.push(tab.id)
            })
            node.components?.forEach((comp: RouteComponent) => {
                allIds.push(comp.id)
            })
        }
        filteredRoutes.forEach(collectIds)
        // Remove duplicates and set all as selected
        setTempSelectedPermissions([...new Set([...tempSelectedPermissions, ...allIds])])
    }

    const handleSelectNone = () => {
        const filteredIds: string[] = []
        const collectIds = (node: RouteItem) => {
            filteredIds.push(node.id)
            node.children?.forEach((child: RouteItem) => collectIds(child))
            node.tab?.forEach((tab: RouteTab) => {
                filteredIds.push(tab.id)
            })
            node.components?.forEach((comp: RouteComponent) => {
                filteredIds.push(comp.id)
            })
        }
        filteredRoutes.forEach(collectIds)
        // Remove all filtered items from selection
        setTempSelectedPermissions(tempSelectedPermissions.filter(id => !filteredIds.includes(id)))
    }

    const handleExpandAll = () => {
        const allNodeIds: string[] = []
        const collectNodeIds = (node: RouteItem) => {
            allNodeIds.push(node.id)
            node.children?.forEach((child: RouteItem) => collectNodeIds(child))
        }
        filteredRoutes.forEach(collectNodeIds)
        setExpandedNodes(new Set(allNodeIds))
    }

    const handleCollapseAll = () => {
        setExpandedNodes(new Set())
    }

    const handleRemovePermission = (id: number) => {
        onPermissionsChange(selectedPermissions.filter(p => p !== id))
    }

    // Enhanced render tree node
    const renderNode = (node: RouteItem, level = 0): React.ReactNode => {
        const hasChildren = node.children && node.children.length > 0
        const hasTabs = node.tab && node.tab.length > 0
        const hasComponents = node.components && node.components.length > 0
        const isExpanded = expandedNodes.has(node.id)
        const paddingLeft = level * 24 + 16
        const isNodeSelected = isSelected(node.id)
        const isNodeAutoSelected = isAutoSelected(node.id)
        
        return (
            <div key={node.id}>
                <div 
                    className={`group flex items-center space-x-3 p-3 transition-all duration-200 border-l-4 ${
                        isNodeSelected 
                            ? 'bg-gradient-to-r from-blue-50 to-blue-50/50 dark:from-blue-950/30 dark:to-blue-950/10 border-blue-500 shadow-sm' 
                            : 'hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-50/30 dark:hover:from-gray-700/50 dark:hover:to-gray-700/20 border-transparent hover:border-gray-200 dark:hover:border-gray-600'
                    }`} 
                    style={{ paddingLeft }}
                >
                    {(hasChildren || hasTabs || hasComponents) && (
                        <button
                            onClick={() => {
                                const newSet = new Set(expandedNodes)
                                if (isExpanded) newSet.delete(node.id)
                                else newSet.add(node.id)
                                setExpandedNodes(newSet)
                            }}
                            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-150 group-hover:bg-gray-100 dark:group-hover:bg-gray-600"
                        >
                            {isExpanded ? 
                                <HiChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" /> : 
                                <HiChevronRight className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                            }
                        </button>
                    )}
                    
                    <Checkbox 
                        checked={isNodeSelected} 
                        onChange={() => handleToggle(node.id)}
                        className="flex-shrink-0"
                    />
                    
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {getIcon('route', node.name, level)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-sm font-medium truncate ${
                                isNodeSelected 
                                    ? 'text-blue-900 dark:text-blue-100' 
                                    : 'text-gray-900 dark:text-gray-100'
                            }`}>
                                {node.name}
                            </span>
                            
                            {isNodeAutoSelected && (
                                <Badge className="bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 dark:from-orange-900/30 dark:to-amber-900/30 dark:text-orange-300 text-xs flex-shrink-0 border border-orange-200 dark:border-orange-700 shadow-sm">
                                    ✨ Auto
                                </Badge>
                            )}
                            
                            {level === 0 && (
                                <Badge className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 dark:from-blue-900/30 dark:to-indigo-900/30 dark:text-blue-300 text-xs flex-shrink-0 border border-blue-200 dark:border-blue-700 shadow-sm">
                                    🏠 Menu
                                </Badge>
                            )}
                            
                            {level > 0 && hasChildren && (
                                <Badge className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 dark:from-green-900/30 dark:to-emerald-900/30 dark:text-green-300 text-xs flex-shrink-0 border border-green-200 dark:border-green-700 shadow-sm">
                                    📁 Submenu
                                </Badge>
                            )}
                        </div>
                        
                        {node.path && (
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                                {node.path}
                            </p>
                        )}
                    </div>
                </div>
                {isExpanded && hasChildren && (
                    <div className="border-l-2 border-gray-200 dark:border-gray-600 ml-8">
                        {node.children!.map((child: RouteItem) => renderNode(child, level + 1))}
                    </div>
                )}
                
                {isExpanded && hasComponents && (
                    <div className="bg-gradient-to-r from-gray-50 to-purple-50/30 dark:from-gray-800/30 dark:to-purple-950/10 border-l border-purple-200 dark:border-purple-800">
                        {node.components!.map((comp: RouteComponent) => {
                            const isCompSelected = isSelected(comp.id)
                            const isCompAutoSelected = isAutoSelected(comp.id)
                            return (
                                <div 
                                    key={comp.id} 
                                    className={`group flex items-center space-x-3 p-3 transition-all duration-200 border-l-4 ${
                                        isCompSelected 
                                            ? 'bg-gradient-to-r from-purple-50 to-purple-50/50 dark:from-purple-950/20 dark:to-purple-950/10 border-purple-500 shadow-sm' 
                                            : 'hover:bg-gradient-to-r hover:from-purple-50/50 hover:to-purple-50/20 dark:hover:from-purple-900/20 dark:hover:to-purple-900/10 border-transparent hover:border-purple-200 dark:hover:border-purple-700'
                                    }`}
                                    style={{ paddingLeft: paddingLeft + 40 }}
                                >
                                    <Checkbox checked={isCompSelected} onChange={() => handleToggle(comp.id)} />
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        {getIcon('component', comp.name)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className={`text-sm font-medium truncate ${
                                                isCompSelected 
                                                    ? 'text-purple-900 dark:text-purple-100' 
                                                    : 'text-gray-700 dark:text-gray-300'
                                            }`}>
                                                {comp.name}
                                            </span>
                                            {isCompAutoSelected && (
                                                <Badge className="bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 dark:from-orange-900/30 dark:to-amber-900/30 dark:text-orange-300 text-xs border border-orange-200 dark:border-orange-700 shadow-sm">✨ Auto</Badge>
                                            )}
                                            <Badge className="bg-gradient-to-r from-purple-100 to-violet-100 text-purple-800 dark:from-purple-900/30 dark:to-violet-900/30 dark:text-purple-300 text-xs border border-purple-200 dark:border-purple-700 shadow-sm">
                                                🧩 {comp.type.charAt(0).toUpperCase() + comp.type.slice(1)}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
                
                {isExpanded && hasTabs && (
                    <div className="bg-gradient-to-r from-indigo-50 to-blue-50/30 dark:from-indigo-950/20 dark:to-blue-950/10 border-l border-indigo-200 dark:border-indigo-800">
                        {node.tab!.map((tab: RouteTab) => {
                            const isTabSelected = isSelected(tab.id)
                            const isTabAutoSelected = isAutoSelected(tab.id)
                            return (
                                <div 
                                    key={tab.id} 
                                    className={`group flex items-center space-x-3 p-3 transition-all duration-200 border-l-4 ${
                                        isTabSelected 
                                            ? 'bg-gradient-to-r from-indigo-100 to-indigo-100/50 dark:from-indigo-950/40 dark:to-indigo-950/20 border-indigo-500 shadow-sm' 
                                            : 'hover:bg-gradient-to-r hover:from-indigo-100/50 hover:to-indigo-100/20 dark:hover:from-indigo-900/30 dark:hover:to-indigo-900/10 border-transparent hover:border-indigo-200 dark:hover:border-indigo-700'
                                    }`}
                                    style={{ paddingLeft: paddingLeft + 40 }}
                                >
                                    <Checkbox checked={isTabSelected} onChange={() => handleToggle(tab.id)} />
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        {getIcon('tab', tab.name)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className={`text-sm font-medium truncate ${
                                                isTabSelected 
                                                    ? 'text-indigo-900 dark:text-indigo-100' 
                                                    : 'text-gray-700 dark:text-gray-300'
                                            }`}>
                                                {tab.name}
                                            </span>
                                            {isTabAutoSelected && (
                                                <Badge className="bg-gradient-to-r from-orange-100 to-amber-100 text-orange-800 dark:from-orange-900/30 dark:to-amber-900/30 dark:text-orange-300 text-xs border border-orange-200 dark:border-orange-700 shadow-sm">✨ Auto</Badge>
                                            )}
                                            <Badge className="bg-gradient-to-r from-indigo-100 to-blue-100 text-indigo-800 dark:from-indigo-900/30 dark:to-blue-900/30 dark:text-indigo-300 text-xs border border-indigo-200 dark:border-indigo-700 shadow-sm">📑 Tab</Badge>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        )
    }

    // Helper function to find a route/component/tab name by ID
    const findRouteNameById = (searchId: string): string | null => {
        const searchInNodes = (nodes: RouteItem[]): string | null => {
            for (const node of nodes) {
                if (node.id === searchId) return node.name
                
                if (node.children) {
                    const found = searchInNodes(node.children)
                    if (found) return found
                }
                
                if (node.tab) {
                    for (const tab of node.tab) {
                        if (tab.id === searchId) return tab.name
                    }
                }
                
                if (node.components) {
                    for (const comp of node.components) {
                        if (comp.id === searchId) return comp.name
                    }
                }
            }
            return null
        }
        return searchInNodes(RoutesData)
    }

    // Selected display - show based on selectedPermissions (final state)
    const selectedBadges = selectedPermissions.map(permissionId => {
        // Find the permission name by ID from API data
        const permission = permissions.find(p => p.id === permissionId)
        let displayName = `Unknown Permission (${permissionId})`
        
        if (permission) {
            // First try to get a user-friendly name from routes config
            const routeName = findRouteNameById(permission.name)
            displayName = routeName || permission.name
        }
        
        return (
            <Badge key={permissionId} className="bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 dark:from-blue-900/20 dark:to-indigo-900/20 dark:text-blue-300 flex items-center gap-1 border border-blue-200 dark:border-blue-700 shadow-sm hover:shadow-md transition-all duration-200">
                <HiOutlineShieldCheck className="w-3 h-3" />
                {displayName}
                <button 
                    onClick={() => handleRemovePermission(permissionId)} 
                    className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5 transition-colors duration-150"
                    title="Remove permission"
                >
                    <HiOutlineX className="w-3 h-3" />
                </button>
            </Badge>
        )
    })

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <label className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-2 block">
                        Route & Component Access
                    </label>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Configure which routes and components this role can access
                    </p>
                </div>
                <Button
                    type='button'
                    size="sm"
                    onClick={handleDialogOpen}
                    icon={<HiOutlineShieldCheck />}
                    className='bg-green-600 hover:bg-green-700 text-white px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200'
                    
                >
                    Manage Access
                </Button>
            </div>

            {/* Enhanced Selected Display */}
            {selectedPermissions.length > 0 ? (
                <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                                <HiOutlineShieldCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100">
                                    Active Permissions
                                </h4>
                                <p className="text-xs text-blue-700 dark:text-blue-300">
                                    {selectedPermissions.length} permission{selectedPermissions.length !== 1 ? 's' : ''} assigned
                                </p>
                            </div>
                        </div>
                        <Button
                            size="sm"
                            variant="plain"
                            type='button'
                            onClick={handleDialogOpen}
                            className="text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-100"
                        >
                            Edit
                        </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {selectedBadges}
                    </div>
                </Card>
            ) : (
                <Card className="p-8 bg-gray-50 dark:bg-gray-800/50 border-dashed border-2 border-gray-200 dark:border-gray-700">
                    <div className="text-center">
                        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full w-fit mx-auto mb-4">
                            <HiOutlineShieldCheck className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                        </div>
                        <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                            No permissions assigned
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                            This role currently has no access permissions. Click the button below to configure access rights.
                        </p>
                            <Button
                                type='button'
                                size="sm"
                                onClick={handleDialogOpen}
                                icon={<HiOutlineShieldCheck />}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                Manage Access
                            </Button>
                    </div>
                </Card>
            )}

            {/* Tree Dialog */}
            <Dialog
                isOpen={showPermissionDialog}
                onClose={handleDialogCancel}
                className="max-h-[92vh] mx-auto"
                width={800}
            >
                <div className="flex flex-col h-[80vh]">
                    {/* Enhanced Header */}
                    <div className="flex-shrink-0 border-b border-gray-200 dark:border-gray-700 p-6">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                                <HiOutlineShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                    Permission Management
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Configure access rights for routes and components
                                </p>
                            </div>
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4">
                            <p className="text-sm text-blue-800 dark:text-blue-200 mb-2 font-medium">
                                💡 Smart Selection Rules:
                            </p>
                            <div className="grid md:grid-cols-2 gap-3 text-xs text-blue-700 dark:text-blue-300">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                    Parent routes auto-select when children are selected
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                                    <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300 text-xs px-1 py-0">Auto</Badge>
                                    <span>indicates auto-selected items</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Search & Actions */}
                    <div className="flex-shrink-0 bg-gray-50 dark:bg-gray-800/50 p-4">
                        <div className="space-y-4">
                            <div className="flex flex-col lg:flex-row gap-4">
                                <div className="flex-1 relative">
                                    <Input
                                        type="text"
                                        placeholder="Search routes, components, or tabs..."
                                        value={searchInput}
                                        onChange={(e) => setSearchInput(e.target.value)}
                                        className="pl-10 pr-4 py-3 text-sm bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                    <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    {searchInput && (
                                        <button
                                            onClick={() => setSearchInput('')}
                                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                        >
                                            <HiOutlineX className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    <div className="flex items-center gap-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700 shadow-sm">
                                        <HiOutlineCollection className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                        <span className="text-blue-800 dark:text-blue-200">
                                            {tempSelectedPermissions.length} selected
                                        </span>
                                    </div>
                                    {filteredRoutes.length > 0 && (
                                        <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm">
                                            <HiOutlineViewGrid className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {filteredRoutes.length} route{filteredRoutes.length !== 1 ? 's' : ''}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-2">
                                <Button 
                                    size="sm" 
                                    variant="plain" 
                                    onClick={handleSelectAll} 
                                    className="text-xs bg-green-50 hover:bg-green-100 text-green-700 dark:bg-green-900/20 dark:hover:bg-green-900/30 dark:text-green-300 border border-green-200 dark:border-green-700 shadow-sm"
                                >
                                    <span className="flex items-center">
                                    <HiCheck className="w-5 h-5 mr-1" />
                                    <p>Select All</p>
                                    </span>
                                </Button>
                                <Button 
                                    size="sm" 
                                    variant="plain" 
                                    onClick={handleSelectNone} 
                                    className="text-xs bg-red-50 hover:bg-red-100 text-red-700 dark:bg-red-900/20 dark:hover:bg-red-900/30 dark:text-red-300 border border-red-200 dark:border-red-700 shadow-sm"
                                >
                               
                                    <span className="flex items-center">
                                        <HiCursorArrowRays className="w-5 h-5 mr-1" />
                                        <p>Deselect All</p>
                                    </span>
                                </Button>
                                <div className="h-4 w-px bg-gray-300 dark:bg-gray-600 mx-1"></div>
                                <Button 
                                    size="sm" 
                                    variant="plain" 
                                    onClick={handleExpandAll} 
                                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-700 shadow-sm"
                                >
                                    <span className="flex items-center">
                                        <HiOutlineFolderOpen className="w-5 h-5 mr-1" />
                                        <p>Expand All</p>
                                    </span>
                                </Button>
                                <Button 
                                    size="sm" 
                                    variant="plain" 
                                    onClick={handleCollapseAll} 
                                    className="text-xs bg-gray-50 hover:bg-gray-100 text-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 shadow-sm"
                                >
                                    <span className="flex items-center">
                                        <HiOutlineFolder className="w-5 h-5 mr-1" />
                                        <p>Collapse All</p>
                                    </span>
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Tree List */}
                    <div className="flex-1 overflow-hidden min-h-0" style={{ maxHeight: '35vh' }}>
                        <div className="h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600">
                            <div 
                                className="h-full overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb:hover]:bg-gray-400"
                                style={{
                                    scrollbarWidth: 'thin',
                                    scrollbarColor: '#9ca3af #f3f4f6',
                                }}
                            >
                                {filteredRoutes.length > 0 ? (
                                    <div className="space-y-0.5 p-1" style={{ minHeight: '100%' }}>
                                        {filteredRoutes.map((route: RouteItem, index) => (
                                            <div key={route.id}>
                                                {renderNode(route, 0)}
                                                {index < filteredRoutes.length - 1 && (
                                                    <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent dark:via-gray-600 mx-2 my-1"></div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-center h-full p-8">
                                        <div className="text-center">
                                            <HiOutlineSearch className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                            <h4 className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
                                                No routes found
                                            </h4>
                                            <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
                                                Try adjusting your search terms or clear the search to see all routes
                                            </p>
                                            {searchInput && (
                                                <Button
                                                    size="sm"
                                                    variant="plain"
                                                    onClick={() => setSearchInput('')}
                                                    className="text-blue-600 hover:text-blue-700"
                                                >
                                                    Clear Search
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Dialog Footer */}
                    <div className="flex-shrink-0 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700 p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                    <div className="p-1.5 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                                        <HiOutlineCollection className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <span className="font-medium">
                                        {tempSelectedPermissions.length} permission{tempSelectedPermissions.length !== 1 ? 's' : ''} selected
                                    </span>
                                </div>
                                
                                {tempSelectedPermissions.length > 0 && (
                                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                        <span className="italic">Changes will be applied when you click &ldquo;Apply Permissions&rdquo;</span>
                                    </div>
                                )}
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <Button
                                    variant="plain"
                                    onClick={handleDialogCancel}
                                    className="px-6 py-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="solid"
                                    onClick={handleDone}
                                    className="px-8 bg-gradient-to-r from-blue-base to-blue-medium hover:from-blue-medium hover:to-blue-lighter text-white"
                                >
                                    Done
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Dialog>
        </div>
    )
}

export default PermissionsMultiSelect