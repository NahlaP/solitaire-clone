import { CONFIG } from 'src/config-global';

// import { OverviewAppView } from 'src/sections/overview/app/view';

import { MainDashboardView } from "../../sections/dashboard/view";
import NewDashboard from 'src/sections/main-dashboard/view/new-dashboard';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  // return <OverviewAppView />;
  return <NewDashboard />
}
