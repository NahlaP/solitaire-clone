import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';

import { useTabs } from 'src/hooks/use-tabs';

import { varAlpha } from 'src/theme/styles';

import DesignTab from './design-tab';
import AuthorityTab from './authority-tab';
import ExecutionTab from './execution-tab';
import { PtlfDashboard } from 'src/types/ptlf-dashboard';

const milestoneHeaders = [
  { id: 'id', label: '#' },
  { id: 'description', label: 'Description' },
  { id: 'days', label: 'Days' },
  { id: 'date', label: 'Date & Action Needed by Tenant' },
];

export default function MilestoneWidget({
  dates,
}: {
  dates?: PtlfDashboard['milestoneWidget'] | null;
}) {
  const tabs = useTabs('design');

  return (
    <Card>
      <CardHeader title="Milestone Dates As Per The Lease" sx={{ pb: 2 }} />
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
          { value: 'design', label: 'Design' },
          { value: 'authority', label: 'Authority' },
          { value: 'execution', label: 'Execution' },
        ].map((tab) => (
          <Tab key={tab.value} value={tab.value} label={tab.label} />
        ))}
      </Tabs>

      {tabs.value === 'design' && <DesignTab headerLabels={milestoneHeaders} data={dates} />}

      {tabs.value === 'authority' && <AuthorityTab headerLabels={milestoneHeaders} />}

      {tabs.value === 'execution' && <ExecutionTab headerLabels={milestoneHeaders} />}
    </Card>
  );
}
