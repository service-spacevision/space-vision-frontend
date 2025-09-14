'use client'

import StatusBadge from '../../../../ui-components/status/_components/StatusBadge'

export default function VesselStatusShowcase() {
    return (
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Enhanced Vessel Status Indicators
            </h3>
            <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex flex-col items-start gap-2">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Vessels</span>
                        <StatusBadge status="active" size="md" />
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Under Maintenance</span>
                        <StatusBadge status="maintenance" size="md" />
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Inactive</span>
                        <StatusBadge status="inactive" size="md" />
                    </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Different Sizes</h4>
                    <div className="flex items-center gap-3">
                        <StatusBadge status="active" size="sm" />
                        <StatusBadge status="active" size="md" />
                        <StatusBadge status="active" size="lg" />
                    </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Without Icons</h4>
                    <div className="flex items-center gap-3">
                        <StatusBadge status="active" showIcon={false} />
                        <StatusBadge status="maintenance" showIcon={false} />
                        <StatusBadge status="inactive" showIcon={false} />
                    </div>
                </div>
            </div>
        </div>
    )
}