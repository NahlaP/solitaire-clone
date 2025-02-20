// import { CONFIG } from "src/config-global";
// import { MainDashboardView } from "../../sections/dashboard/view";
import MasterTrackerReport from 'src/sections/report/masterTracker/masterTracker';

// ----------------------------------------------------------------------

export const metadata = { title: `Master Tracker Report` };

export default function MasterTrackerPage() {
  // return <OverviewAppView />;
  return <MasterTrackerReport />;
}
