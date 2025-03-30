'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import TicketList from '../ticket-list';

export function TicketListView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Tickets"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <TicketList />
    </DashboardContent>
  );
}
