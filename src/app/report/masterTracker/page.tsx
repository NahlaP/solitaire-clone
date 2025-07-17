// import { CONFIG } from "src/config-global";
// import { MainDashboardView } from "../../sections/dashboard/view";
import { NotFoundView } from 'src/sections/error';
import MasterTrackerReport from 'src/sections/report/masterTracker/masterTracker';
import awsAxios from 'src/utils/aws-axios';

// ----------------------------------------------------------------------

export const metadata = { title: `Master Tracker Report` };

export default async function MasterTrackerPage() {
  try {
    const { data } = await awsAxios.get('/reports/mastertracker');
    return <MasterTrackerReport data={data} />;
  } catch (error) {
    console.error('Error fetching master tracker data:', error);
    return <NotFoundView hideLayout />;
  }
}
