'use client';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import FileList from 'src/sections/smt-file-management/view/file-list';

export default function Page() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="File Management"
        links={[
          { name: 'Dashboard', href: '/dashboard' },
          { name: 'File List', href: paths.dashboard.files.root },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <FileList />
    </DashboardContent>
  );
}
