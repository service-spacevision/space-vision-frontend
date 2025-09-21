import dashboardsNavigationConfig from './dashboards.navigation.config'
// import uiComponentNavigationConfig from './ui-components.navigation.config'
// import conceptsNavigationConfig from './concepts.navigation.config'
// import authNavigationConfig from './auth.navigation.config'
// import othersNavigationConfig from './others.navigation.config'
// import guideNavigationConfig from './guide.navigation.config'
import type { NavigationTree } from '@/@types/navigation'
import platformNavigationConfig from './platform.navigation.config'

const navigationConfig: NavigationTree[] = [
    ...dashboardsNavigationConfig,
    ...platformNavigationConfig,
    // ...conceptsNavigationConfig,
    // ...uiComponentNavigationConfig,
    // ...authNavigationConfig,
    // ...othersNavigationConfig,
    // ...guideNavigationConfig,
]

export default navigationConfig
