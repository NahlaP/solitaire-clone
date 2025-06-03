"use client";

import { CustomBreadcrumbs } from "src/components/custom-breadcrumbs";
import { DashboardContent } from "src/layouts/dashboard";
import { paths } from "src/routes/paths";
import Company from "src/sections/company/view";

export default function Page() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Company List"
        links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'List' }]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />
      <Company />
    </DashboardContent>
  )
}