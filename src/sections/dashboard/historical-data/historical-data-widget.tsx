import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';

import { useTabs } from 'src/hooks/use-tabs';

import { varAlpha } from 'src/theme/styles';

import InitiationTab from './initiation-tab';
import DesignTab from './design-tab';
import MobilizationTab from './mobilization-tab';
import DeliveryTab from './delivery-tab';
import CloseOutTab from './close-out-tab';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';

const milestoneHeaders = [
  { id: 'id', label: '#' },
  { id: 'description', label: 'Description' },
  // { id: 'date', label: 'Date Approved' },
  { id: 'version', label: 'Version' },
];

export default function HistoricalDataWidget({
  dates,
  unitId,
}: {
  dates?: PtlfDashboard['milestoneWidget'] | null;
  unitId: string;
}) {
  const tabs = useTabs('initiation');

  return (
    <Card>
      <CardHeader title="Historical Data Submission Record" sx={{ pb: 2 }} />
      <Tabs
        value={tabs.value}
        onChange={tabs.onChange}
        sx={{
          px: 3,
          boxShadow: (theme) =>
            `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
        }}
      >
        {[
          { value: 'initiation', label: 'Initiation Phase' },
          { value: 'design', label: 'Design Phase' },
          { value: 'mobilization', label: 'Mobilization Phase' },
          { value: 'delivery', label: 'Delivery Phase' },
          { value: 'closeout', label: 'Closeout Phase' },
        ].map((tab) => (
          <Tab key={tab.value} value={tab.value} label={tab.label} />
        ))}
      </Tabs>

      {tabs.value === 'initiation' && (
        <InitiationTab headerLabels={milestoneHeaders} data={dates} unitId={unitId} />
      )}

      {tabs.value === 'design' && <DesignTab headerLabels={milestoneHeaders} unitId={unitId} />}

      {tabs.value === 'mobilization' && (
        <MobilizationTab headerLabels={milestoneHeaders} unitId={unitId} />
      )}

      {tabs.value === 'delivery' && <DeliveryTab headerLabels={milestoneHeaders} />}

      {tabs.value === 'closeout' && <CloseOutTab headerLabels={milestoneHeaders} />}
    </Card>
  );
}
