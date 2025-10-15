export type Period = 'thisMonth' | 'thisWeek' | 'thisYear'

// API Query Parameter Type
export type AnalyticsPeriodParam = 'week' | 'month' | 'year'

export type MetricsData = {
    users: {
        total: number
        active: number
    }
    groups: {
        total: number
        active: number
    }
    vessels: {
        total: number
        active: number
    }
}

export type VesselAnalyticData = {
    totalPriorityUsages: {
        value: number
    }
    totalStandardUsages: {
        value: number
    }
    series: {
        name: string
        data: number[]
    }[]
    date: string[]
}

export type TopOrganizationData = {
    totalUsages: number
    organizations: {
        id: string
        name: string
        img: string
        total: number
    }[]
}

export type TopVesselData = {
    name: string
    totalpriorityDataUsages: {
        usages: number
    }
    totalStandardDataUsages: {
        usages: number
    }
}

export type PeriodAnalyticData = {
    metrics: MetricsData
    vesselAnalytic: VesselAnalyticData
    topOrganizations: TopOrganizationData
    topVessels: TopVesselData[]
}

export type AnalyticDashboardData = Record<Period, PeriodAnalyticData>

// API Response Type
export type AnalyticsApiResponse = {
    success: boolean
    message: string
    data: {
        thisWeek: PeriodAnalyticData
        thisMonth: PeriodAnalyticData
        thisYear: PeriodAnalyticData
    }
}
