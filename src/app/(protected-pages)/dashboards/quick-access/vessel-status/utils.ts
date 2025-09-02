import type { VesselData, FilterOptions } from './types'


// Formats bytes to GB with decimal places

export function formatBytes(bytes: number, decimals: number = 2): number {
    if (bytes === 0) return 0
    const gb = bytes / (1024 * 1024 * 1024)
    return Math.round(gb * Math.pow(10, decimals)) / Math.pow(10, decimals)
}

// Filters vessel data based on provided filters

export function filterVesselData(data: VesselData[], filters: FilterOptions): VesselData[] {
    return data.filter((vessel) => {
        // Filter by vessel
        if (filters.vessel !== 'all-vessels' && !vessel.vessel.toLowerCase().includes(filters.vessel.toLowerCase())) {
            return false
        }
        
        // Add more filtering logic as needed
        return true
    })
}


// Sorts vessel data by different criteria

export function sortVesselData(data: VesselData[], sortBy: 'vessel' | 'usage' | 'kitp', order: 'asc' | 'desc' = 'asc'): VesselData[] {
    return [...data].sort((a, b) => {
        let comparison = 0
        
        switch (sortBy) {
            case 'vessel':
                comparison = a.vessel.localeCompare(b.vessel)
                break
            case 'usage':
                comparison = a.combinedGB - b.combinedGB
                break
            case 'kitp':
                comparison = a.kitpNumber.localeCompare(b.kitpNumber)
                break
            default:
                return 0
        }
        
        return order === 'desc' ? -comparison : comparison
    })
}


// Calculates total usage statistics

export function calculateTotalUsage(data: VesselData[]) {
    return data.reduce((totals, vessel) => ({
        totalPriority: totals.totalPriority + vessel.totalPriorityGB,
        totalStandard: totals.totalStandard + vessel.totalStandardGB,
        totalCombined: totals.totalCombined + vessel.combinedGB,
        vesselCount: totals.vesselCount + 1
    }), {
        totalPriority: 0,
        totalStandard: 0,
        totalCombined: 0,
        vesselCount: 0
    })
}

// Generates mock data for testing

export function generateMockVesselData(): VesselData[] {
    return [
        { vessel: 'Tug Master', kitpNumber: 'KIT401827122BGD', totalPriorityGB: 2.83, totalStandardGB: 0, combinedGB: 2.83 },
        { vessel: 'Alfred N', kitpNumber: 'KIT403124357KNT', totalPriorityGB: 3.02, totalStandardGB: 0, combinedGB: 3.02 },
        { vessel: 'Prajyot', kitpNumber: 'KIT403296830ZVH', totalPriorityGB: 4.72, totalStandardGB: 0.05, combinedGB: 4.77 },
        { vessel: 'Tasiilaq', kitpNumber: 'KITP00118430', totalPriorityGB: 0.33, totalStandardGB: 0, combinedGB: 0.33 },
        { vessel: 'ENNINBERG', kitpNumber: 'KITP00118628', totalPriorityGB: 1.73, totalStandardGB: 0, combinedGB: 1.73 },
        { vessel: 'Killutaq', kitpNumber: 'KITP00121387', totalPriorityGB: 42.78, totalStandardGB: 0, combinedGB: 42.78 },
        { vessel: 'polarstjornan', kitpNumber: 'KITP00124148', totalPriorityGB: 0.64, totalStandardGB: 0, combinedGB: 0.64 },
        { vessel: 'Gadus', kitpNumber: 'KITP00137073', totalPriorityGB: 0.57, totalStandardGB: 0, combinedGB: 0.57 }
    ]
}