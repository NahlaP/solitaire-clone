'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import NotesList from '../notes-list';

export function NotesListView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Notes List"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <NotesList />
    </DashboardContent>
  );
}
