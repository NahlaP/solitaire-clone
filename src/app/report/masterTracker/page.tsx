// import { CONFIG } from "src/config-global";
// import { MainDashboardView } from "../../sections/dashboard/view";
import { NotFoundView } from 'src/sections/error';
import MasterTrackerReport from 'src/sections/report/masterTracker/masterTracker';

// ----------------------------------------------------------------------

export const metadata = { title: `Master Tracker Report` };

export default async function MasterTrackerPage() {
  const data = await fetch(
    'https://bvrjroym3a.execute-api.eu-north-1.amazonaws.com/dev/reports/mastertracker'
  );

  const response = await data.json();

  if (!data.ok) return <NotFoundView hideLayout />;

  return <MasterTrackerReport data={response} />;
}
