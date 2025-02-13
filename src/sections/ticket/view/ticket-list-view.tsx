'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import FormTicketNewEditForm from '../ticket-new-edit-form';

export function TicketListView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ticket List"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Tickets', href: paths.dashboard.tickets.root },
          { name: 'List' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <FormTicketNewEditForm />
    </DashboardContent>
  );
}
