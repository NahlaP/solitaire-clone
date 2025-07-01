import { CONFIG } from 'src/config-global';

import { MainDashboardView } from 'src/sections/main-dashboard/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return <MainDashboardView />;
}
