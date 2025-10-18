import { PageAccessGuard } from '@/components/shared/PageAccessGuard'
import { PAGE_PERMISSIONS } from '@/constants/page-permissions.constant'
import AnalyticDashboard from './_components/AnalyticDashboard'

export default function Page() {
    return (
        <PageAccessGuard pageKey={PAGE_PERMISSIONS.DASHBOARD.ANALYTIC}>
            <AnalyticDashboard />
        </PageAccessGuard>
    )
}
