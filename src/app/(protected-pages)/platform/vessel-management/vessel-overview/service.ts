import type { Vessel, VesselFilterOptions, AddVesselFormData } from './types'

// Mock API responses
interface VesselApiResponse {
    success: boolean
    data: Vessel[]
    pagination: {
        total: number
        page: number
        pageSize: number
        totalPages: number
    }
    message?: string
}

interface AddVesselApiResponse {
    success: boolean
    data: Vessel
    message?: string
}

// Mock data
const mockVessels: Vessel[] = [
    {
        id: '1',
        vesselName: 'Al Mabrouk I',
        kitpNumber: 'KIT001ABC',
        subscriptionPlan: 'Premium Plan',
        group: 'al-mabrouk',
        status: 'active',
        location: 'Mediterranean Sea',
        lastActivity: '2024-12-07T10:30:00Z',
        totalUsage: 750,
        createdAt: '2024-01-15T08:00:00Z',
        updatedAt: '2024-12-07T10:30:00Z',
    },
    {
        id: '2',
        vesselName: 'Al Mabrouk II',
        kitpNumber: 'KIT002DEF',
        subscriptionPlan: 'Standard Plan',
        group: 'al-mabrouk',
        status: 'active',
        location: 'Red Sea',
        lastActivity: '2024-12-06T14:15:00Z',
        totalUsage: 420,
        createdAt: '2024-02-20T09:00:00Z',
        updatedAt: '2024-12-06T14:15:00Z',
    },
    {
        id: '3',
        vesselName: 'Mediterranean Star',
        kitpNumber: 'KIT003GHI',
        subscriptionPlan: 'Unlimited Plan',
        group: 'mediterranean-fleet',
        status: 'maintenance',
        location: 'Port of Valencia',
        lastActivity: '2024-12-05T16:45:00Z',
        totalUsage: 1200,
        createdAt: '2024-03-10T07:30:00Z',
        updatedAt: '2024-12-05T16:45:00Z',
    },
    {
        id: '4',
        vesselName: 'Atlantic Explorer',
        kitpNumber: 'KIT004JKL',
        subscriptionPlan: 'Basic Plan',
        group: 'atlantic-group',
        status: 'inactive',
        location: 'Port of Lisbon',
        lastActivity: '2024-11-28T12:00:00Z',
        totalUsage: 85,
        createdAt: '2024-04-05T10:00:00Z',
        updatedAt: '2024-11-28T12:00:00Z',
    },
    {
        id: '5',
        vesselName: 'Pacific Voyager',
        kitpNumber: 'KIT005MNO',
        subscriptionPlan: 'Premium Plan',
        group: 'pacific-vessels',
        status: 'active',
        location: 'Pacific Ocean',
        lastActivity: '2024-12-07T08:20:00Z',
        totalUsage: 980,
        createdAt: '2024-05-12T11:15:00Z',
        updatedAt: '2024-12-07T08:20:00Z',
    },
]

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

// Filter vessels based on filters
const filterVessels = (vessels: Vessel[], filters: VesselFilterOptions): Vessel[] => {
    return vessels.filter(vessel => {
        // Search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase()
            const matches = vessel.vesselName.toLowerCase().includes(searchLower) ||
                           vessel.kitpNumber.toLowerCase().includes(searchLower) ||
                           vessel.group.toLowerCase().includes(searchLower) ||
                           vessel.subscriptionPlan.toLowerCase().includes(searchLower)
            if (!matches) return false
        }

        // Status filter
        if (filters.status !== 'all' && vessel.status !== filters.status) {
            return false
        }

        // Group filter
        if (filters.group !== 'all' && vessel.group !== filters.group) {
            return false
        }

        // Subscription plan filter
        if (filters.subscriptionPlan !== 'all' && vessel.subscriptionPlan !== filters.subscriptionPlan) {
            return false
        }

        // Date range filter
        if (filters.startDate && filters.endDate) {
            const vesselDate = new Date(vessel.createdAt)
            if (vesselDate < filters.startDate || vesselDate > filters.endDate) {
                return false
            }
        }

        return true
    })
}

export class VesselService {
    private static vessels: Vessel[] = [...mockVessels]

    /**
     * Get vessels with filtering and pagination
     */
    static async getVessels(filters: VesselFilterOptions): Promise<VesselApiResponse> {
        await delay(500) // Simulate API call

        try {
            const filteredVessels = filterVessels(this.vessels, filters)
            const total = filteredVessels.length
            const totalPages = Math.ceil(total / filters.pageSize)
            
            // Paginate results
            const startIndex = (filters.page - 1) * filters.pageSize
            const endIndex = startIndex + filters.pageSize
            const paginatedVessels = filteredVessels.slice(startIndex, endIndex)

            return {
                success: true,
                data: paginatedVessels,
                pagination: {
                    total,
                    page: filters.page,
                    pageSize: filters.pageSize,
                    totalPages,
                }
            }
        } catch {
            return {
                success: false,
                data: [],
                pagination: {
                    total: 0,
                    page: 1,
                    pageSize: filters.pageSize,
                    totalPages: 0,
                },
                message: 'Failed to fetch vessels'
            }
        }
    }

    /**
     * Get vessel by ID
     */
    static async getVesselById(id: string): Promise<{ success: boolean; data?: Vessel; message?: string }> {
        await delay(300)

        try {
            const vessel = this.vessels.find(v => v.id === id)
            if (!vessel) {
                return {
                    success: false,
                    message: 'Vessel not found'
                }
            }

            return {
                success: true,
                data: vessel
            }
        } catch {
            return {
                success: false,
                message: 'Failed to fetch vessel'
            }
        }
    }

    /**
     * Add new vessel
     */
    static async addVessel(vesselData: AddVesselFormData): Promise<AddVesselApiResponse> {
        await delay(800) // Simulate API call

        try {
            // Check if KITP number already exists
            const existingVessel = this.vessels.find(v => v.kitpNumber === vesselData.kitpNumber)
            if (existingVessel) {
                return {
                    success: false,
                    data: {} as Vessel,
                    message: 'KITP number already exists'
                }
            }

            const newVessel: Vessel = {
                id: Date.now().toString(),
                ...vesselData,
                status: 'active',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }

            this.vessels.push(newVessel)

            return {
                success: true,
                data: newVessel,
                message: 'Vessel added successfully'
            }
        } catch {
            return {
                success: false,
                data: {} as Vessel,
                message: 'Failed to add vessel'
            }
        }
    }

    /**
     * Update vessel
     */
    static async updateVessel(id: string, updates: Partial<Vessel>): Promise<AddVesselApiResponse> {
        await delay(600)

        try {
            const vesselIndex = this.vessels.findIndex(v => v.id === id)
            if (vesselIndex === -1) {
                return {
                    success: false,
                    data: {} as Vessel,
                    message: 'Vessel not found'
                }
            }

            // If updating KITP number, check for duplicates
            if (updates.kitpNumber) {
                const existingVessel = this.vessels.find(v => v.kitpNumber === updates.kitpNumber && v.id !== id)
                if (existingVessel) {
                    return {
                        success: false,
                        data: {} as Vessel,
                        message: 'KITP number already exists'
                    }
                }
            }

            const updatedVessel = {
                ...this.vessels[vesselIndex],
                ...updates,
                updatedAt: new Date().toISOString(),
            }

            this.vessels[vesselIndex] = updatedVessel

            return {
                success: true,
                data: updatedVessel,
                message: 'Vessel updated successfully'
            }
        } catch {
            return {
                success: false,
                data: {} as Vessel,
                message: 'Failed to update vessel'
            }
        }
    }

    /**
     * Delete vessel
     */
    static async deleteVessel(id: string): Promise<{ success: boolean; message?: string }> {
        await delay(400)

        try {
            const vesselIndex = this.vessels.findIndex(v => v.id === id)
            if (vesselIndex === -1) {
                return {
                    success: false,
                    message: 'Vessel not found'
                }
            }

            this.vessels.splice(vesselIndex, 1)

            return {
                success: true,
                message: 'Vessel deleted successfully'
            }
        } catch {
            return {
                success: false,
                message: 'Failed to delete vessel'
            }
        }
    }

    /**
     * Get vessel statistics
     */
    static async getVesselStats(): Promise<{
        success: boolean
        data?: {
            total: number
            active: number
            inactive: number
            maintenance: number
            groups: { [key: string]: number }
            plans: { [key: string]: number }
        }
        message?: string
    }> {
        await delay(300)

        try {
            const stats = {
                total: this.vessels.length,
                active: this.vessels.filter(v => v.status === 'active').length,
                inactive: this.vessels.filter(v => v.status === 'inactive').length,
                maintenance: this.vessels.filter(v => v.status === 'maintenance').length,
                groups: {} as { [key: string]: number },
                plans: {} as { [key: string]: number },
            }

            // Group by group
            this.vessels.forEach(vessel => {
                stats.groups[vessel.group] = (stats.groups[vessel.group] || 0) + 1
            })

            // Group by subscription plan
            this.vessels.forEach(vessel => {
                stats.plans[vessel.subscriptionPlan] = (stats.plans[vessel.subscriptionPlan] || 0) + 1
            })

            return {
                success: true,
                data: stats
            }
        } catch {
            return {
                success: false,
                message: 'Failed to fetch vessel statistics'
            }
        }
    }
}
