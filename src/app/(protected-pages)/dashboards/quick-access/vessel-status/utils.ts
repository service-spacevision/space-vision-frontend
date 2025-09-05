import type { VesselData, VesselChartData, FilterOptions } from './types'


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

// Simple seeded random number generator for deterministic results
function seededRandom(seed: number): () => number {
    let x = Math.sin(seed) * 10000
    return function () {
        x = Math.sin(x) * 10000
        return x - Math.floor(x)
    }
}

// Generates mock data for testing with deterministic values
export function generateMockVesselData(): VesselData[] {
    const baseData = [
        { vessel: 'Tug Master', kitpNumber: 'KIT401827122BGD', totalPriorityGB: 2.83, totalStandardGB: 0, combinedGB: 2.83 },
        { vessel: 'Alfred N', kitpNumber: 'KIT403124357KNT', totalPriorityGB: 3.02, totalStandardGB: 0, combinedGB: 3.02 },
        { vessel: 'Prajyot', kitpNumber: 'KIT403296830ZVH', totalPriorityGB: 4.72, totalStandardGB: 0.05, combinedGB: 4.77 },
        { vessel: 'Tasiilaq', kitpNumber: 'KITP00118430', totalPriorityGB: 0.33, totalStandardGB: 0, combinedGB: 0.33 },
        { vessel: 'ENNINBERG', kitpNumber: 'KITP00118628', totalPriorityGB: 1.73, totalStandardGB: 0, combinedGB: 1.73 },
        { vessel: 'Killutaq', kitpNumber: 'KITP00121387', totalPriorityGB: 42.78, totalStandardGB: 0, combinedGB: 42.78 },
        { vessel: 'polarstjornan', kitpNumber: 'KITP00124148', totalPriorityGB: 0.64, totalStandardGB: 0, combinedGB: 0.64 },
        { vessel: 'Gadus', kitpNumber: 'KITP00137073', totalPriorityGB: 0.57, totalStandardGB: 0, combinedGB: 0.57 }
    ]

    // Generate additional mock data for pagination testing with deterministic values
    const additionalData: VesselData[] = []
    const vesselNames = [
        'Atlantic Breeze', 'Pacific Explorer', 'Northern Star', 'Southern Cross', 'Eastern Wind',
        'Western Wave', 'Arctic Hunter', 'Antarctic Rover', 'Mediterranean Pearl', 'Caribbean Queen',
        'Baltic Warrior', 'North Sea Pioneer', 'Ocean Voyager', 'Sea Navigator', 'Marine Explorer',
        'Aqua Ranger', 'Blue Horizon', 'Deep Ocean', 'Tidal Force', 'Wave Runner'
    ]

    // Use seeded random for deterministic results
    const random = seededRandom(12345)

    for (let i = 0; i < 50; i++) {
        const vesselName = vesselNames[i % vesselNames.length] + ` ${Math.floor(i / vesselNames.length) + 1}`
        const kitNumber = `KITP${(100000 + i * 1337).toString().padStart(8, '0')}`
        const priorityGB = Math.round((random() * 50 + 0.1) * 100) / 100
        const standardGB = Math.round((random() * 10) * 100) / 100

        additionalData.push({
            vessel: vesselName,
            kitpNumber: kitNumber,
            totalPriorityGB: priorityGB,
            totalStandardGB: standardGB,
            combinedGB: Math.round((priorityGB + standardGB) * 100) / 100
        })
    }

    return [...baseData, ...additionalData]
}

// Generates time-series chart data for vessels with deterministic values
export function generateVesselChartData(): VesselChartData[] {
    const baseVessels = [
        { vessel: 'Tug Master', kitpNumber: 'KIT401827122BGD' },
        { vessel: 'Alfred N', kitpNumber: 'KIT403124357KNT' },
        { vessel: 'Prajyot', kitpNumber: 'KIT403296830ZVH' },
        { vessel: 'Tasiilaq', kitpNumber: 'KITP00118430' },
        { vessel: 'ENNINBERG', kitpNumber: 'KITP00118628' },
        { vessel: 'Killutaq', kitpNumber: 'KITP00121387' },
        { vessel: 'polarstjornan', kitpNumber: 'KITP00124148' },
        { vessel: 'Gadus', kitpNumber: 'KITP00137073' }
    ]

    // Generate date range (last 7 days)
    const dateRange: string[] = []
    const today = new Date()
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today)
        date.setDate(date.getDate() - i)
        dateRange.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
    }

    // Use seeded random for deterministic chart data

    return baseVessels.map((vessel, vesselIndex) => {
        const prioritySeries = dateRange.map((date, dateIndex) => {
            // Create deterministic seed based on vessel and date indices
            const seedValue = vesselIndex * 1000 + dateIndex * 100 + 1
            const vesselRandom = seededRandom(seedValue)
            return {
                x: date,
                y: Math.round((vesselRandom() * 10 + 1) * 100) / 100 // Usage between 1-11 GB
            }
        })

        const standardSeries = dateRange.map((date, dateIndex) => {
            // Create deterministic seed based on vessel and date indices
            const seedValue = vesselIndex * 1000 + dateIndex * 100 + 2
            const vesselRandom = seededRandom(seedValue)
            return {
                x: date,
                y: Math.round((vesselRandom() * 5) * 100) / 100 // Usage between 0-5 GB
            }
        })

        const totalPriorityGB = prioritySeries.reduce((sum, point) => sum + point.y, 0)
        const totalStandardGB = standardSeries.reduce((sum, point) => sum + point.y, 0)

        return {
            vessel: vessel.vessel,
            kitpNumber: vessel.kitpNumber,
            totalPriorityGB: Math.round(totalPriorityGB * 100) / 100,
            totalStandardGB: Math.round(totalStandardGB * 100) / 100,
            combinedGB: Math.round((totalPriorityGB + totalStandardGB) * 100) / 100,
            prioritySeries,
            standardSeries,
            dateRange
        }
    })
}