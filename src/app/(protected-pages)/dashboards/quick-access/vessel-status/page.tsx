'use client'

import { VesselStatusContainer } from './_components'

export default function Page() {
    return (
        <div className="flex flex-col gap-6 p-6">
            {/* Page Header */}
            <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Vessel Status
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Monitor and analyze Starlink usage across all vessels
                </p>
            </div>

            {/* Main Content */}
            <VesselStatusContainer />
        </div>
    )
}
