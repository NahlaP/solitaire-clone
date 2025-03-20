import { CONFIG } from 'src/config-global';

// import { OverviewAppView } from 'src/sections/overview/app/view';

import { MainDashboardView } from "../../sections/dashboard/view";

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  // return <OverviewAppView />;
  return <MainDashboardView />;
}
