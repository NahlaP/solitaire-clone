'use client';

import { useState } from 'react';

import { Box, Card, Tab, Tabs } from '@mui/material';
import { Theme } from '@emotion/react';

import { useTabs } from 'src/hooks/use-tabs';
import { varAlpha } from 'src/theme/styles';

import { paths } from 'src/routes/paths';
import { DashboardContent } from 'src/layouts/dashboard';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { IRoles } from 'src/types/official/user';

import TicketList from '../ticket-list';

const MOCK_ROLE: IRoles = 'TAR'

export function TicketListView() {

  const tabs = useTabs('myTicket'); 

  const TAB_OPTIONS = [
    { value: 'myTicket', label: 'My Tickets' },
    { value: 'assignedTicket', label: 'Assigned to Me' },
  ];

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Tickets"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      {MOCK_ROLE === 'SMT' ? (
        <Card>
          <Tabs
            value={tabs.value}
            onChange={tabs.onChange}
            sx={{
              px: 3,
              boxShadow: (theme) =>
                `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }}
          >
            {TAB_OPTIONS.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} />
            ))}
          </Tabs>

          {tabs.value === 'myTicket' && (
            <Box sx={{ p: 3 }}>
              <TicketList currentUserRole={MOCK_ROLE} canCreateOverride/>
            </Box>
          )}

          {tabs.value === 'assignedTicket' && (
            <Box sx={{ p: 3 }}>
              <TicketList currentUserRole={MOCK_ROLE} canCreateOverride={false} />
            </Box>
          )}
        </Card>
      ) : (
        <Card sx={{ p: 3 }}>
          <TicketList currentUserRole={MOCK_ROLE} canCreateOverride/>
        </Card>
      )}
    </DashboardContent>
  );
}

